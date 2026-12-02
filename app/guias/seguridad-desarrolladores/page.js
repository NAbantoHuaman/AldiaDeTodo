import Link from 'next/link';
import Image from 'next/image';
import {
  Shield, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Lock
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
  title: "Seguridad para Desarrolladores desde Cero: OWASP, Auth y APIs Seguras (2026)",
  description: "Aprende seguridad informática para programadores en 15 capítulos: modelo STRIDE, validación Zod, SQLi, XSS y CSP, CSRF/CORS, Argon2id, JWT/Passkeys, IDOR, SSRF, Rate Limit, secretos, SCA, logging y 6 proyectos defensivos.",
  openGraph: {
    title: "Seguridad para Desarrolladores desde Cero: OWASP, Auth y APIs Seguras (2026)",
    description: "Curso práctico en 4 niveles sobre AppSec y OWASP Top 10 con código real en JavaScript, SQL y configuraciones listas para producción.",
    url: "https://aldiadetodo.com/guias/seguridad-desarrolladores",
    type: "article",
    images: [{ url: '/images/guias/seguridad.png' }]
  },
  alternates: { canonical: '/guias/seguridad-desarrolladores' },
};

const chapters = [
  { id: "01", label: "Mentalidad AppSec y modelo de amenazas simple (STRIDE)", href: "#mentalidad-appsec" },
  { id: "02", label: "Validación estricta de entradas y listas permitidas con Zod", href: "#validacion-entradas" },
  { id: "03", label: "Inyección SQL y cómo eliminarla con consultas parametrizadas", href: "#inyeccion-sql" },
  { id: "04", label: "Cross-Site Scripting (XSS) y Content-Security-Policy (CSP)", href: "#xss-csp" },
  { id: "05", label: "CSRF, CORS bien configurado y cookies HttpOnly / SameSite", href: "#csrf-cors-cookies" },
  { id: "06", label: "Almacenamiento seguro de contraseñas con Argon2id y bcrypt", href: "#hashing-contrasenas" },
  { id: "07", label: "Sesiones opacas, JWT de vida corta y Passkeys (WebAuthn)", href: "#autenticacion-jwt" },
  { id: "08", label: "Control de acceso roto (IDOR/BOLA) y autorización por dueño", href: "#idor-autorizacion" },
  { id: "09", label: "SSRF, Path Traversal y subidas de archivos seguras", href: "#ssrf-archivos" },
  { id: "10", label: "Rate Limiting, paginación acotada y errores sin fugas", href: "#rate-limit-errores" },
  { id: "11", label: "Gestión de secretos, TLS 1.3 y cifrado autenticado AES-GCM", href: "#secretos-cifrado" },
  { id: "12", label: "Seguridad de dependencias (SCA), lockfiles y Supply Chain", href: "#seguridad-dependencias" },
  { id: "13", label: "Logging seguro sin filtrar tokens ni datos sensibles PII", href: "#logging-seguro" },
  { id: "14", label: "Seguridad al integrar IA: Prompt Injection y herramientas", href: "#seguridad-ia" },
  { id: "15", label: "Checklist AppSec antes de producción y recursos OWASP", href: "#checklist-produccion" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Defensa Web Fundamental",
    subtitle: "STRIDE, validación estricta, SQLi, XSS/CSP y cookies/CORS",
    chapters: [
      { id: "sd-01", num: "01", label: "Mentalidad AppSec y STRIDE", href: "#mentalidad-appsec" },
      { id: "sd-02", num: "02", label: "Validación y allowlists", href: "#validacion-entradas" },
      { id: "sd-03", num: "03", label: "Adiós Inyección SQL", href: "#inyeccion-sql" },
      { id: "sd-04", num: "04", label: "XSS y cabeceras CSP", href: "#xss-csp" },
      { id: "sd-05", num: "05", label: "CSRF, CORS y cookies", href: "#csrf-cors-cookies" },
    ],
  },
  {
    levelNumber: 2,
    title: "Autenticación, Acceso y APIs",
    subtitle: "Argon2id, sesiones/JWT, prevención de IDOR, SSRF y Rate Limit",
    chapters: [
      { id: "sd-06", num: "06", label: "Hash de claves Argon2id", href: "#hashing-contrasenas" },
      { id: "sd-07", num: "07", label: "Sesiones, JWT y Passkeys", href: "#autenticacion-jwt" },
      { id: "sd-08", num: "08", label: "Prevenir IDOR / BOLA", href: "#idor-autorizacion" },
      { id: "sd-09", num: "09", label: "SSRF y subida de archivos", href: "#ssrf-archivos" },
      { id: "sd-10", num: "10", label: "Rate Limit y errores", href: "#rate-limit-errores" },
    ],
  },
  {
    levelNumber: 3,
    title: "Infraestructura, Logs y Funciones IA",
    subtitle: "Secretos, dependencias SCA, auditoría de logs y endpoints con LLM",
    chapters: [
      { id: "sd-11", num: "11", label: "Secretos y cifrado AES", href: "#secretos-cifrado" },
      { id: "sd-12", num: "12", label: "Dependencias y lockfiles", href: "#seguridad-dependencias" },
      { id: "sd-13", num: "13", label: "Logging sin fugas PII", href: "#logging-seguro" },
      { id: "sd-14", num: "14", label: "Seguridad en apps con IA", href: "#seguridad-ia" },
    ],
  },
  {
    levelNumber: 4,
    title: "Checklist de Lanzamiento",
    subtitle: "Verificación pre-producción y referencias OWASP",
    chapters: [
      { id: "sd-15", num: "15", label: "Checklist OWASP final", href: "#checklist-produccion" },
    ],
  },
];

const glossaryTerms = [
  { term: "OWASP Top 10", definition: "Lista de referencia internacional con las diez categorías de vulnerabilidades web más críticas y frecuentes.", example: "A01: Broken Access Control" },
  { term: "Inyección SQL (SQLi)", definition: "Fallo al concatenar texto del usuario dentro de una consulta SQL permitiendo alterar su lógica.", example: "SELECT ... WHERE id = $1" },
  { term: "XSS (Cross-Site Scripting)", definition: "Ejecución de JavaScript no autorizado en el navegador de la víctima por renderizar HTML sin escapar.", example: "Evitar dangerouslySetInnerHTML crudo" },
  { term: "CSP (Content-Security-Policy)", definition: "Cabecera HTTP que restringe desde qué orígenes exactos puede cargar scripts o recursos el navegador.", example: "script-src 'self'" },
  { term: "CSRF", definition: "Ataque que induce al navegador autenticado de una víctima a enviar una petición involuntaria a otro sitio.", example: "Cookies SameSite=Lax + token CSRF" },
  { term: "CORS", definition: "Mecanismo de navegador que decide qué orígenes externos pueden leer respuestas HTTP de tu API.", example: "Access-Control-Allow-Origin estricto" },
  { term: "Cookie HttpOnly", definition: "Bandera que impide que JavaScript del navegador lea la cookie de sesión mediante document.cookie.", example: "HttpOnly; Secure; SameSite=Lax" },
  { term: "Argon2id", definition: "Algoritmo moderno resistente a GPUs recomendado por OWASP para guardar hashes irreversibles de contraseñas.", example: "argon2.hash(password)" },
  { term: "IDOR / BOLA", definition: "Permitir acceso a un recurso ajeno cambiando un ID (/facturas/105) sin verificar propiedad en backend.", example: "WHERE id = $1 AND user_id = $2" },
  { term: "SSRF", definition: "Server-Side Request Forgery: hacer que tu servidor realice peticiones hacia IPs internas o metadatos cloud.", example: "Bloquear 169.254.169.254 y 127.0.0.1" },
  { term: "Path Traversal", definition: "Usar secuencias ../ en nombres de archivo para leer o escribir fuera de la carpeta autorizada.", example: "path.basename() + validar prefijo" },
  { term: "Rate Limiting", definition: "Límite de peticiones por IP/usuario en una ventana de tiempo para frenar fuerza bruta y DoS.", example: "Máx. 5 intentos de login/minuto" },
  { term: "Mínimo Privilegio", definition: "Dar a cada usuario, token o servicio únicamente los permisos mínimos necesarios para su función.", example: "Usuario BD app sin DROP DATABASE" },
  { term: "Fail Closed", definition: "Ante duda o fallo en una comprobación de seguridad, denegar el acceso por defecto en lugar de permitirlo.", example: "if (!autorizado) return 403;" },
  { term: "WebAuthn / Passkeys", definition: "Autenticación criptográfica asimétrica vinculada al dominio que vuelve inútil el phishing clásico.", example: "Huella o llave FIDO2 sin clave" },
  { term: "AES-GCM", definition: "Cifrado simétrico autenticado que protege confidencialidad e integridad de datos almacenados.", example: "crypto.createCipheriv('aes-256-gcm', ...)" },
  { term: "Sanitización vs Validación", definition: "Validar rechaza entradas fuera de formato esperado; sanitizar limpia caracteres peligrosos antes de usar o mostrar.", example: "z.string().email().max(120)" },
  { term: "Defense in Depth", definition: "Múltiples capas independientes (validación + auth + SQL parametrizado + CSP) para que un fallo no abra todo.", example: "Varios controles en cascada" },
];

const faqs = [
  {
    q: "¿Es suficiente validar los formularios en React o HTML para proteger el servidor?",
    a: "Nunca. La validación del navegador mejora la experiencia visual pero cualquiera puede enviar peticiones HTTP modificadas con curl o Postman. Toda validación real, cálculo de precios y autorización debe ejecutarse en el backend."
  },
  {
    q: "¿Por qué nunca debo guardar contraseñas cifradas con AES o con SHA-256 rápido?",
    a: "Cifrar es reversible si roban la llave, y SHA-256 calcula miles de millones de hashes por segundo en tarjetas gráficas. Las contraseñas deben guardarse con funciones lentas con salt por usuario diseñadas para resistir fuerza bruta: Argon2id o bcrypt."
  },
  {
    q: "¿Qué diferencia hay entre Autenticación (AuthN) y Autorización (AuthZ)?",
    a: "Autenticación confirma quién eres (login con clave o Passkey). Autorización decide qué puedes hacer con cada recurso concreto (por ejemplo, comprobar que la factura #42 realmente pertenece a tu cuenta y no a la de otro cliente)."
  },
  {
    q: "¿Conviene guardar el JWT en localStorage o en cookies HttpOnly?",
    a: "Para sesiones web de navegador, las cookies HttpOnly + Secure + SameSite=Lax suelen ser más seguras frente a robo por XSS, ya que ningún script JS puede leer document.cookie."
  },
  {
    q: "¿Cómo protejo el endpoint cuando un usuario sube avatares o PDFs?",
    a: "Nunca confíes en la extensión del nombre ni en el Content-Type que envía el cliente. Verifica los primeros bytes reales (magic bytes), limita el tamaño máximo, renombra el archivo con UUID y sírvelo desde un dominio o bucket estático aislado sin ejecución de scripts."
  },
  {
    q: "¿Qué es exactamente un fallo IDOR y por qué lidera el OWASP Top 10?",
    a: "Ocurre cuando cambias /api/pedidos/100 por /api/pedidos/101 y el servidor devuelve los datos de otro cliente porque solo comprobó que estabas logueado, no que eras el dueño del pedido 101."
  },
  {
    q: "¿Un ORM como Prisma o Drizzle elimina al 100 % la inyección SQL?",
    a: "En consultas normales sí porque parametrizan automáticamente, pero si utilizas sus métodos de escape crudo (como $queryRawUnsafe o interpolar strings dentro de sql.raw()) reabres la vulnerabilidad."
  },
  {
    q: "¿Debo devolver los stack traces de error completos al frontend para depurar más rápido?",
    a: "Jamás en producción. Un stack trace filtra rutas de carpetas, versiones de librerías y fragmentos SQL a atacantes. Registra el detalle interno en logs seguros del servidor y responde al cliente un código genérico como HTTP 500 con un requestId."
  }
];

export default function GuiaSeguridadDesarrolladoresCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Seguridad para Desarrolladores desde Cero: OWASP, Auth y APIs Seguras (2026)',
    description: 'Curso práctico de AppSec en 15 capítulos: validación estricta, SQL parametrizado, XSS/CSP, CSRF/CORS, Argon2id, prevención IDOR, SSRF, Rate Limit y 6 proyectos aplicados.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-04-09',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/seguridad-desarrolladores',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-20 md:py-24 border-b border-blue-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-700 hover:text-blue-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-blue-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 rotate-6 border-4 border-white">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Seguridad para Desarrolladores: <span className="text-blue-600">OWASP y APIs Seguras</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende a escribir aplicaciones web resistentes desde el primer endpoint: 15 capítulos prácticos cubriendo validación, SQLi, XSS, CORS, Argon2id, control de acceso (IDOR), SSRF y 6 bloques defensivos reales.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-blue-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-blue-600" /> OWASP Top 10 aplicado</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-blue-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Lock className="w-4 h-4 text-blue-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Seguridad para Desarrolladores desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/seguridad.png" alt="Guía completa de Seguridad para Desarrolladores y OWASP" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-blue-500 pl-6 bg-blue-50/70 py-6 rounded-r-3xl pr-6">
            La mayoría de brechas en aplicaciones web no vienen de criptografía exótica rota, sino de tres descuidos diarios: confiar en la entrada del usuario, olvidar validar propiedad del recurso en backend (IDOR) y exponer secretos o errores crudos.
          </p>

          <GuideProgressIndex guideSlug="seguridad-desarrolladores" levels={levels} accentColor="blue" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Defensa Web Fundamental</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: amenazas STRIDE, validación, SQL parametrizado, XSS/CSP y cookies.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="mentalidad-appsec" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-600 shrink-0" /> 1. Mentalidad AppSec y modelo de amenazas simple (STRIDE)
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de codificar una función sensible (pagos, login, subida de archivos), hacerte 3 preguntas rápidas con <strong>STRIDE</strong> revela fallos antes de escribir una línea: ¿pueden hacerse pasar por otro?, ¿alterar precios en tránsito?, ¿leer lo ajeno?
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Principio</th>
                  <th className="px-4 py-3 font-bold">Qué significa en código</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Fail Closed</td>
                  <td className="px-4 py-3 text-slate-700">Denegar por defecto si falta sesión, rol o validación</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Nunca confíes en el cliente</td>
                  <td className="px-4 py-3 text-slate-700">Recalcula totales, descuentos y permisos en servidor</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Defense in Depth</td>
                  <td className="px-4 py-3 text-slate-700">Combinar validación + autorización + mínimo privilegio en BD</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Nunca leas 'precio' desde el formulario del carrito del cliente
async function calcularTotalServidor(itemsCliente, catalogoDB) {
  let total = 0;
  for (const item of itemsCliente) {
    const prod = await catalogoDB.buscarPorId(item.id);
    if (!prod || item.cantidad <= 0) throw new Error('Item inválido');
    total += prod.precioOficial * item.cantidad;
  }
  return total;
}`}
            language="javascript"
            title="calcular_precio_en_servidor.js"
          />
          <CodeBlock
            code={`// Patrón Fail Closed: autorizar explícitamente y rechazar todo lo demás
function puedeEditarDocumento(usuario, doc) {
  if (!usuario?.id) return false;
  return usuario.id === doc.autorId || usuario.rol === 'admin';
}`}
            language="javascript"
            title="fail_closed_auth.js"
          />
          <MistakeCard
            title="Aceptar el total calculado por React o campos 'esAdmin: true' enviados en req.body"
            language="javascript"
            wrongCode={`await db.usuarios.crear({ ...req.body }); // ¡Mass Assignment: usuario envía role='admin'!`}
            errorText="Permite escalada inmediata de privilegios o compras por $0.01."
            fixedCode={`await db.usuarios.crear({ email: validado.email, nombre: validado.nombre, rol: 'user' });`}
            explanation="Extrae explícitamente solo los campos permitidos del request; jamás hagas spread directo de req.body."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Detecta el riesgo en esta ruta de perfil: await User.update(userId, req.body)."
            ]}
            solutionCode={`// Mass Assignment: cualquiera puede mandar { role: 'admin', saldo: 99999 }.
// Arreglo: construir lista blanca -> { nombre: data.nombre, bio: data.bio }.`}
            language="javascript"
            solutionExplanation="Fijar listas blancas de campos mutables elimina el Mass Assignment."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-01" accentColor="blue" objective="Aplicas Fail Closed y desconfías por defecto de cualquier payload HTTP." />

          {/* CAP 2 */}
          <h2 id="validacion-entradas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 2. Validación estricta de entradas y listas permitidas con Zod
          </h2>
          <p>
            <strong>Introducción:</strong> Intentar bloquear caracteres malos uno por uno (<em>blocklist</em>) siempre falla porque hay miles de codificaciones equivalentes. Define esquemas estrictos con tipo, longitud máxima y formato permitido (<em>allowlist</em>) usando librerías como <strong>Zod</strong> o <strong>Pydantic</strong>.
          </p>
          <CodeBlock
            code={`import { z } from 'zod';

const RegistroSchema = z.object({
  email: z.string().trim().email().max(120),
  edad: z.number().int().min(13).max(120),
  plan: z.enum(['gratis', 'pro'])
});`}
            language="javascript"
            title="validacion_zod_allowlist.js"
          />
          <CodeBlock
            code={`// Normalizar unicode y longitudes antes de procesar evita bypasses y consumos extremos
function limpiarTextoSeguro(s, maxLen = 500) {
  return String(s ?? '').normalize('NFKC').trim().slice(0, maxLen);
}`}
            language="javascript"
            title="limpiar_largo_entrada.js"
          />
          <MistakeCard
            title="Validar longitud mínima sin poner límite máximo (max)"
            language="javascript"
            wrongCode={`password: z.string().min(8)`}
            errorText="Un atacante envía un texto de 2 MB como contraseña y satura tu CPU haciendo bcrypt/Argon2 (Hash DoS)."
            fixedCode={`password: z.string().min(10).max(128)`}
            explanation="Toda cadena recibida por internet debe tener longitud máxima explícita."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Escribe un esquema Zod para validar un código de cupón alfanumérico en mayúsculas entre 4 y 12 caracteres."
            ]}
            solutionCode={`const CuponSchema = z.string().regex(/^[A-Z0-9]{4,12}$/);`}
            language="javascript"
            solutionExplanation="Las expresiones regulares ancladas (^ y $) aceptan únicamente caracteres seguros."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-02" accentColor="blue" objective="Validas todas las entradas en backend mediante allowlists con topes." />

          {/* CAP 3 */}
          <h2 id="inyeccion-sql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 3. Inyección SQL y cómo eliminarla con consultas parametrizadas
          </h2>
          <p>
            <strong>Introducción:</strong> La Inyección SQL sigue apareciendo cuando alguien pega cadenas de usuario dentro de un string SQL con <code>+</code> o <code>\${}</code>. Usando <strong>consultas parametrizadas</strong> (<em>prepared statements</em>), el motor SQL trata el input exclusivamente como dato literal, jamás como código ejecutable.
          </p>
          <CodeBlock
            code={`// SEGURO: parámetros separados ($1, ?) — la BD nunca interpreta el valor como sintaxis SQL
const res = await db.query(
  'SELECT id, nombre FROM usuarios WHERE email = $1 AND activo = true',
  [emailValidado]
);`}
            language="javascript"
            title="sql_parametrizado.js"
          />
          <CodeBlock
            code={`// Para identificadores dinámicos (ej. ORDER BY columna), usa un mapa allowlist:
const COLUMNAS_PERMITIDAS = { nombre: 'nombre', fecha: 'created_at' };
const colSegura = COLUMNAS_PERMITIDAS[req.query.sort] || 'created_at';`}
            language="javascript"
            title="allowlist_order_by.js"
          />
          <MistakeCard
            title="Concatenar variables en ORDER BY o en cláusulas SQL crudas ($queryRawUnsafe)"
            language="javascript"
            wrongCode={`db.query(\`SELECT * FROM productos ORDER BY \${req.query.orden}\`);`}
            errorText="Los parámetros $1 solo protegen valores, no nombres de columnas ni palabras clave SQL."
            fixedCode={`const col = ['precio', 'nombre'].includes(req.query.orden) ? req.query.orden : 'nombre';`}
            explanation="Cualquier nombre dinámico de tabla o columna debe mapearse contra una lista cerrada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Reescribe en forma parametrizada segura: `SELECT * FROM pedidos WHERE cliente_id = '${id}'`."
            ]}
            solutionCode={`db.query('SELECT * FROM pedidos WHERE cliente_id = $1', [id]);`}
            language="javascript"
            solutionExplanation="Los marcadores de parámetro separan por completo código SQL de datos del usuario."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-03" accentColor="blue" objective="Erradicas inyecciones SQL usando placeholders y allowlists de columnas." />

          {/* CAP 4 */}
          <h2 id="xss-csp" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 4. Cross-Site Scripting (XSS) y Content-Security-Policy (CSP)
          </h2>
          <p>
            <strong>Introducción:</strong> XSS ocurre cuando contenido escrito por un usuario termina ejecutándose como script en el navegador de otros (ej. comentarios con <code>&lt;img onerror=...&gt;</code>). React y los frameworks modernos escapan texto automáticamente en <code>{`{texto}`}</code>, salvo si usas <code>innerHTML</code> o enlaces <code>javascript:</code>.
          </p>
          <CodeBlock
            code={`// Verificar esquemas de URL guardadas por usuarios (bloquea 'javascript:alert(1)')
function esUrlHttpSegura(urlStr) {
  try {
    const u = new URL(urlStr);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
console.log(esUrlHttpSegura('javascript:alert(1)'), esUrlHttpSegura('https://aldiadetodo.com'));`}
            language="javascript"
            title="validar_esquema_url_xss.js"
            output="false true"
          />
          <CodeBlock
            code={`# Cabecera Content-Security-Policy estricta de segunda línea de defensa
Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none';`}
            language="bash"
            title="cabecera_csp.sh"
          />
          <MistakeCard
            title="Insertar texto o Markdown convertido a HTML con dangerouslySetInnerHTML sin sanitizar"
            language="javascript"
            wrongCode={`<div dangerouslySetInnerHTML={{ __html: comentarioUsuario }} />`}
            errorText="Permite robar sesiones o actuar en nombre de cualquiera que abra esa página."
            fixedCode={`// Renderiza como texto plano {comentario} o sanitiza estrictamente con DOMPurify`}
            explanation="Incluso usando librerías Markdown, desactiva HTML crudo o pásalo por un sanitizador probado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "¿Qué peligro esconde <a href={usuario.sitioWeb}>Visitar</a> si no validaste que empiece con https:// o http://?"
            ]}
            solutionCode={`// Si el usuario guardó 'javascript:fetch(...)' como su web, al hacer clic cualquiera ejecutará JavaScript en su sesión.`}
            language="javascript"
            solutionExplanation="Valida siempre new URL(url).protocol antes de pintar enlaces de usuarios."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-04" accentColor="blue" objective="Previenes XSS validando protocolos URL, evitando innerHTML y aplicando CSP." />

          {/* CAP 5 */}
          <h2 id="csrf-cors-cookies" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-blue-600 shrink-0" /> 5. CSRF, CORS bien configurado y cookies HttpOnly / SameSite
          </h2>
          <p>
            <strong>Introducción:</strong> Con cookies seguras (<code>HttpOnly; Secure; SameSite=Lax</code>), el navegador protege automáticamente peticiones mutantes contra la mayoría de ataques <strong>CSRF</strong>. Y en <strong>CORS</strong> nunca reflejes ciegamente cualquier <code>Origin</code> junto a credenciales activas.
          </p>
          <CodeBlock
            code={`// Cookie de sesión moderna endurecida
Set-Cookie: sid=tok_aleatorio_seguro; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`}
            language="bash"
            title="cookie_endurecida.sh"
          />
          <CodeBlock
            code={`// CORS seguro: lista exacta de dominios propios permitidos
const ORIGENES_VALIDOS = new Set(['https://aldiadetodo.com', 'https://app.aldiadetodo.com']);
function obtenerHeaderCors(origin) {
  return ORIGENES_VALIDOS.has(origin) ? origin : null;
}`}
            language="javascript"
            title="cors_allowlist.js"
          />
          <MistakeCard
            title="Reflejar el header Origin recibido tal cual con Access-Control-Allow-Credentials: true"
            language="javascript"
            wrongCode={`res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
res.setHeader('Access-Control-Allow-Credentials', 'true');`}
            errorText="Permite a cualquier sitio web malicioso leer tus APIs privadas aprovechando la sesión del visitante."
            fixedCode={`// Compara req.headers.origin contra un Set exacto de dominios de confianza`}
            explanation="No uses regex permisivas tipo .endsWith('midominio.com') (fácilmente engañable con midominio.com.malo.com)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "¿Por qué una operación que cambia contraseña o borra cuenta NUNCA debe hacerse mediante petición HTTP GET?"
            ]}
            solutionCode={`// Porque GET puede dispararse desde una etiqueta <img> o enlace con SameSite=Lax; usa siempre POST/DELETE + CSRF/SameSite.`}
            language="javascript"
            solutionExplanation="Mantener GET puramente idempotente sin efectos secundarios es regla básica HTTP."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Defensa Web"
            question="¿Cuál combinación de atributos en Set-Cookie bloquea que JavaScript acceda a la cookie y mitiga peticiones externas CSRF?"
            options={[
              "HttpOnly; Secure; SameSite=Lax",
              "Access-Control-Allow-Origin: *",
              "localStorage.setItem + eval",
              "POST sin Content-Type"
            ]}
            correctIndex={0}
            explanation="Correcto: HttpOnly oculta la cookie al JS, Secure exige HTTPS y SameSite=Lax frena envío en formularios de terceros."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-05" accentColor="blue" objective="Blindas sesiones con cookies HttpOnly/SameSite y listas CORS exactas." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Autenticación, Acceso y APIs</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: Argon2id, sesiones/JWT, prevención de IDOR, SSRF y Rate Limit.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="hashing-contrasenas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-blue-600 shrink-0" /> 6. Almacenamiento seguro de contraseñas con Argon2id y bcrypt
          </h2>
          <p>
            <strong>Introducción:</strong> Si algún día se filtra una copia de tu tabla <code>usuarios</code>, <strong>Argon2id</strong> (o <code>bcrypt</code> / <code>scrypt</code>) hace computacionalmente carísimo adivinar contraseñas usando un salt único por usuario y alto costo de memoria.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Algoritmo</th>
                  <th className="px-4 py-3 font-bold">Uso recomendado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Argon2id</td>
                  <td className="px-4 py-3 text-slate-700">Primera opción OWASP para contraseñas de usuarios</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">scrypt / bcrypt (cost &gt;= 12)</td>
                  <td className="px-4 py-3 text-slate-700">Excelentes alternativas cuando Argon2 no está nativo</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">SHA-256</td>
                  <td className="px-4 py-3 text-slate-700">Integridad de archivos y tokens API de alta entropía (NO passwords humanos)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Uso nativo sin dependencias externas en Node.js con crypto.scrypt
import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto';

function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return \`\${salt}:\${hash}\`;
}`}
            language="javascript"
            title="scrypt_nativo_node.js"
          />
          <CodeBlock
            code={`// Verificación en tiempo constante (timingSafeEqual) contra Timing Attacks
function verifyPassword(password, stored) {
  const [salt, keyHex] = stored.split(':');
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = scryptSync(password, salt, 64);
  return timingSafeEqual(keyBuf, derived);
}`}
            language="javascript"
            title="verificar_tiempo_constante.js"
          />
          <MistakeCard
            title="Usar MD5, SHA-1 o SHA-256 sin salt para contraseñas de login"
            language="javascript"
            wrongCode={`crypto.createHash('sha256').update(password).digest('hex')`}
            errorText="Permite probar miles de millones de contraseñas por segundo con diccionarios precalculados."
            fixedCode={`// Usa argon2.hash(pwd) o scrypt con salt aleatorio de 16 bytes por usuario`}
            explanation="Además, permite contraseñas largas (hasta 128 caracteres) para incentivar frases seguras."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "¿Por qué se usa timingSafeEqual() al comparar hashes o firmas HMAC?"
            ]}
            solutionCode={`// Porque comparar strings con === se detiene en el primer carácter diferente, revelando tiempos medibles a atacantes.`}
            language="javascript"
            solutionExplanation="Siempre compara tokens secretos y firmas en tiempo constante."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-06" accentColor="blue" objective="Proteges contraseñas con Argon2id/scrypt y comparaciones seguras." />

          {/* CAP 7 */}
          <h2 id="autenticacion-jwt" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 7. Sesiones opacas, JWT de vida corta y Passkeys (WebAuthn)
          </h2>
          <p>
            <strong>Introducción:</strong> Recuerda que los <strong>JWT</strong> están firmados pero <strong>no cifrados</strong> (cualquiera lee su payload en Base64) y no pueden revocarse fácilmente antes de caducar salvo con lista de revocación. Para sesiones web clásicas usar una cookie con ID opaco en Redis suele ser más simple y revocable al instante.
          </p>
          <CodeBlock
            code={`// Generar un ID de sesión opaco criptográficamente impredecible
import { randomBytes } from 'node:crypto';
const sessionId = randomBytes(32).toString('base64url');`}
            language="javascript"
            title="token_sesion_opaco.js"
          />
          <CodeBlock
            code={`// Verificar JWT fijando explícitamente el algoritmo esperado (nunca aceptes alg='none')
// jwt.verify(token, PUBLIC_KEY, { algorithms: ['RS256'] });`}
            language="javascript"
            title="jwt_algoritmo_fijo.js"
          />
          <MistakeCard
            title="Guardar datos privados (salarios, tokens internos) dentro del payload de un JWT o confiar en jwt.decode()"
            language="javascript"
            wrongCode={`const payload = jwt.decode(token); // ¡NO verifica la firma!`}
            errorText="Cualquier atacante crea su propio JSON en Base64 con { rol: 'admin' }."
            fixedCode={`// Usa siempre verify() especificando algoritmo permitido y verifica expiración exp`}
            explanation="decode() solo decodifica Base64; únicamente verify() comprueba la firma criptográfica."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Si un empleado deja la empresa hoy, ¿qué tipo de sesión se revoca instantáneamente con un solo comando?"
            ]}
            solutionCode={`// Una sesión opaca guardada en Redis / BD: basta borrar su clave DEL sid:xxx y queda bloqueado al segundo.`}
            language="javascript"
            solutionExplanation="Los JWT puros seguirían válidos hasta su expiración salvo implementar blacklist."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-07" accentColor="blue" objective="Eliges entre sesiones opacas, JWT verificados y WebAuthn sin trampas." />

          {/* CAP 8 */}
          <h2 id="idor-autorizacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 8. Control de acceso roto (IDOR/BOLA) y autorización por dueño
          </h2>
          <p>
            <strong>Introducción:</strong> Es el fallo número 1 en APIs modernas. No basta tener un middleware <code>requireAuth</code>: cada consulta o actualización debe incluir en la cláusula <code>WHERE</code> el ID del usuario autenticado (salvo rol administrador verificado).
          </p>
          <CodeBlock
            code={`// PATRÓN SEGURO ANTI-IDOR: incluir dueño directamente en el filtro de base de datos
async function obtenerFacturaPropia(facturaId, usuarioId) {
  const row = await db.queryOne(
    'SELECT * FROM facturas WHERE id = $1 AND usuario_id = $2',
    [facturaId, usuarioId]
  );
  if (!row) throw new Error('No autorizado o inexistente');
  return row;
}`}
            language="javascript"
            title="consulta_anti_idor.js"
          />
          <CodeBlock
            code={`// Usar UUIDv4 además dificulta enumeración secuencial (?id=1,2,3...), aunque NO reemplaza la autorización
import { randomUUID } from 'node:crypto';
const recursoId = randomUUID();`}
            language="javascript"
            title="uuid_no_reemplaza_auth.js"
          />
          <MistakeCard
            title="Cambiar IDs numéricos a UUIDs y pensar que ya no hace falta comprobar propietario"
            language="javascript"
            wrongCode={`// SELECT * FROM facturas WHERE uuid = $1  <-- sin comprobar usuario_id`}
            errorText="Si un UUID aparece en logs, referers o emails, cualquiera con ese link lee la factura ajena."
            fixedCode={`// Mantén SIEMPRE AND usuario_id = $2 en servidor aunque uses UUID`}
            explanation="Los UUID dificultan adivinar, pero la autorización real siempre es verificar pertenencia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Corrige este DELETE vulnerable: DELETE FROM comentarios WHERE id = $1."
            ]}
            solutionCode={`DELETE FROM comentarios WHERE id = $1 AND autor_id = $2;`}
            language="sql"
            solutionExplanation="Así nadie puede borrar comentarios ajenos cambiando el parámetro id."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-08" accentColor="blue" objective="Eliminas fallos IDOR verificando pertenencia directa en cada operación." />

          {/* CAP 9 */}
          <h2 id="ssrf-archivos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 9. SSRF, Path Traversal y subidas de archivos seguras
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando tu backend descarga una URL enviada por el usuario (ej. avatar remoto o webhook) puede ser engañado para consultar <code>http://127.0.0.1</code> o metadatos cloud (<strong>SSRF</strong>). Y al guardar archivos en disco, un nombre como <code>../../.env</code> causa <strong>Path Traversal</strong>.
          </p>
          <CodeBlock
            code={`import path from 'node:path';

// Prevenir Path Traversal resolviendo ruta y exigiendo que permanezca dentro de baseDir
function resolverRutaSegura(baseDir, nombreArchivo) {
  const base = path.resolve(baseDir);
  const destino = path.resolve(base, path.basename(nombreArchivo));
  if (!destino.startsWith(base + path.sep)) throw new Error('Ruta inválida');
  return destino;
}`}
            language="javascript"
            title="prevenir_path_traversal.js"
          />
          <CodeBlock
            code={`// Para webhooks/URLs externas: exige HTTPS público y bloquea rangos privados/localhost tras resolver DNS
function esHostObviamentePrivado(hostname) {
  return hostname === 'localhost' || hostname.startsWith('127.') || hostname.startsWith('169.254.');
}`}
            language="javascript"
            title="bloqueo_ssrf_basico.js"
          />
          <MistakeCard
            title="Guardar archivos subidos por usuarios dentro de /public con su nombre original"
            language="javascript"
            wrongCode={`fs.writeFileSync('./public/uploads/' + file.originalname, file.buffer)`}
            errorText="Si suben un archivo HTML/SVG malicioso o sobrescriben archivos de ruta, ejecutan XSS en tu dominio."
            fixedCode={`// Valida MIME real (magic bytes), genera nombre UUID y sírvelos desde bucket/CDN separado con Content-Disposition`}
            explanation="Aislar archivos subidos en dominio separado neutraliza XSS por archivos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "¿Qué ocurre si un servicio permite descargar avatares desde cualquier URL y un atacante envía http://169.254.169.254/latest/meta-data/?"
            ]}
            solutionCode={`// SSRF: tu servidor cloud consulta su propio servicio interno de metadatos y podría devolver credenciales IAM temporales.`}
            language="javascript"
            solutionExplanation="Bloquea rangos IP privados, link-local y redirecciones HTTP en fetches iniciados por usuarios."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-09" accentColor="blue" objective="Mitigas SSRF, Path Traversal y subidas maliciosas." />

          {/* CAP 10 */}
          <h2 id="rate-limit-errores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 10. Rate Limiting, paginación acotada y errores sin fugas
          </h2>
          <p>
            <strong>Introducción:</strong> Sin límites en rutas sensibles (login, reset de clave, endpoints de IA) o sin tope en <code>?limit=999999</code>, una sola persona puede saturar tu base de datos o probar miles de claves. Devuelve siempre errores genéricos al exterior (<code>Credenciales inválidas</code>) para evitar enumerar cuentas.
          </p>
          <CodeBlock
            code={`// Acotar siempre tamaño máximo de página en endpoints de listado
function normalizarPaginacion(query) {
  const limit = Math.min(Math.max(Number(query.limit) || 20, 1), 100);
  const page = Math.max(Number(query.page) || 1, 1);
  return { limit, offset: (page - 1) * limit };
}`}
            language="javascript"
            title="paginacion_acotada.js"
          />
          <CodeBlock
            code={`// Respuesta de login unificada para evitar enumeración de correos registrados
const ERROR_LOGIN = { error: 'Correo o contraseña incorrectos' };`}
            language="javascript"
            title="anti_enumeracion_login.js"
          />
          <MistakeCard
            title="Responder 'Usuario no existe' vs 'Contraseña incorrecta' en /login y /forgot-password"
            language="javascript"
            wrongCode={`if (!user) return res.status(404).json({ error: 'Ese correo no está registrado' });`}
            errorText="Permite a bots descubrir qué correos tienen cuenta en tu plataforma."
            fixedCode={`// Devuelve siempre mensaje neutro único ('Si el correo existe, enviaremos instrucciones')`}
            explanation="Mismo mensaje y mismo tiempo de respuesta aproximado evitan enumeración."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Si normalizarPaginacion recibe ?limit=500000, ¿qué número devuelve?"
            ]}
            solutionCode={`// 100: el tope máximo evita volcar toda la tabla en memoria.`}
            language="javascript"
            solutionExplanation="Limitar tamaños de consulta es defensa directa contra DoS."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Auth y Acceso"
            question="¿Cómo evitas de raíz un fallo IDOR al consultar /api/pedidos/[id]?"
            options={[
              "Incluir AND usuario_id = usuarioAutenticado.id directamente en la consulta SQL/ORM antes de devolver el registro",
              "Cambiar el ID numérico por un UUID sin validar usuario",
              "Usar SHA-256 sin salt",
              "Permitir limit=10000"
            ]}
            correctIndex={0}
            explanation="Correcto: verificar pertenencia explícita en servidor es la única garantía contra IDOR."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-10" accentColor="blue" objective="Proteges APIs contra fuerza bruta, abuso de paginación y enumeración." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Infraestructura, Logs y Funciones IA</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: secretos, cifrado, dependencias SCA, logging y LLMs seguros.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="secretos-cifrado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-blue-600 shrink-0" /> 11. Gestión de secretos, TLS 1.3 y cifrado autenticado AES-GCM
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando necesitas guardar un dato recuperable altamente sensible (como un token OAuth de tercero en tu BD) usas cifrado simétrico autenticado <strong>AES-256-GCM</strong> con IV aleatorio único cada vez, nunca cifrado determinista antiguo sin integridad.
          </p>
          <CodeBlock
            code={`import { createCipheriv, randomBytes } from 'node:crypto';

function cifrarDato(texto, key32Bytes) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key32Bytes, iv);
  const enc = Buffer.concat([cipher.update(texto, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { iv: iv.toString('hex'), tag: tag.toString('hex'), data: enc.toString('hex') };
}`}
            language="javascript"
            title="aes_256_gcm.js"
          />
          <CodeBlock
            code={`# Nunca subas .env reales a Git: mantenlo en .gitignore y ofrece .env.example vacío
echo ".env" >> .gitignore
echo "DATABASE_URL=" > .env.example`}
            language="bash"
            title="env_gitignore.sh"
          />
          <MistakeCard
            title="Reutilizar el mismo IV fijo o usar AES-ECB en datos cifrados"
            language="javascript"
            wrongCode={`const ivFijo = Buffer.alloc(16, 0);`}
            errorText="Permite detectar patrones repetidos e incluso recuperar texto plano en modos como GCM/CTR."
            fixedCode={`const iv = randomBytes(12); // nuevo IV aleatorio en cada operación`}
            explanation="El IV no es secreto pero jamás debe repetirse bajo la misma llave."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "¿Qué aporta el AuthTag de AES-GCM frente a un cifrado sin autenticación?"
            ]}
            solutionCode={`// Detecta si alguien manipuló un solo bit del texto cifrado antes de descifrarlo (integridad + confidencialidad).`}
            language="javascript"
            solutionExplanation="Por eso hoy siempre se recomienda AEAD como AES-256-GCM o ChaCha20-Poly1305."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-11" accentColor="blue" objective="Cifras datos sensibles con AES-256-GCM y proteges tus variables." />

          {/* CAP 12 */}
          <h2 id="seguridad-dependencias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 12. Seguridad de dependencias (SCA), lockfiles y Supply Chain
          </h2>
          <p>
            <strong>Introducción:</strong> Vigilar tus paquetes de terceros evita heredar fallos conocidos o ataques de paquetes falsos (<em>typosquatting</em>). Fija siempre tu lockfile en Git, instala en CI con <code>npm ci</code> y revisa dependencias con <code>npm audit --omit=dev</code>.
          </p>
          <CodeBlock
            code={`# Auditoría limpia de dependencias en producción + verificación de lockfile
npm ci
npm audit --omit=dev --audit-level=high`}
            language="bash"
            title="auditoria_dependencias.sh"
          />
          <MistakeCard
            title="Instalar paquetes recién buscados sin comprobar el nombre exacto del autor oficial"
            language="bash"
            wrongCode={`npm install lodashs # typo malicioso (typosquatting)`}
            errorText="Un script postinstall puede leer inmediatamente tus variables ~/.ssh o .env."
            fixedCode={`# Revisa descargas semanales, repositorio fuente y usa --ignore-scripts si auditas algo nuevo`}
            explanation="Minimiza librerías innecesarias para reducir superficie de ataque."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Qué archivo del repositorio congela hashes SHA exactos de todo tu árbol npm?"
            ]}
            solutionCode={`// package-lock.json (o pnpm-lock.yaml / yarn.lock).`}
            language="bash"
            solutionExplanation="Nunca pongas lockfiles dentro de .gitignore en aplicaciones."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-12" accentColor="blue" objective="Auditas paquetes externos y congelas entregas con lockfiles." />

          {/* CAP 13 */}
          <h2 id="logging-seguro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-600 shrink-0" /> 13. Logging seguro sin filtrar tokens ni datos sensibles PII
          </h2>
          <p>
            <strong>Introducción:</strong> Los logs mal hechos acaban en servicios de terceros o capturas de pantalla cargados con contraseñas, cabeceras <code>Authorization</code> o números de tarjeta. Redacta campos sensibles automáticamente antes de registrar eventos y evita el <strong>Log Injection</strong> de saltos de línea.
          </p>
          <CodeBlock
            code={`// Redactor central de logs antes de escribir a stdout
const CAMPOS_SENSIBLES = new Set(['password', 'token', 'authorization', 'secret']);

function sanitizarLog(obj) {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, CAMPOS_SENSIBLES.has(k.toLowerCase()) ? '[REDACTED]' : v])
  );
}
console.log(sanitizarLog({ evento: 'login', token: 'abc12345' }));`}
            language="javascript"
            title="redactor_logs_seguro.js"
            output="{ evento: 'login', token: '[REDACTED]' }"
          />
          <MistakeCard
            title="Hacer console.log('Headers:', req.headers) al depurar autenticación"
            language="javascript"
            wrongCode={`console.log('Request falla:', req.headers, req.body);`}
            errorText="Deja cookies de sesión, Bearer tokens y contraseñas guardadas en texto plano en tu historial de logs."
            fixedCode={`// Loguea únicamente requestId, ruta, código HTTP y usuarioId (no credenciales ni cuerpos completos)`}
            explanation="Si ocurre un incidente, tus logs deben ayudar a investigar, no empeorar la brecha."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "¿Qué 3 eventos de seguridad conviene registrar siempre con fecha e IP?"
            ]}
            solutionCode={`// 1. Intentos fallidos repetidos de login; 2. Cambio de contraseña/email/2FA; 3. Denegaciones 403 sobre rutas admin.`}
            language="javascript"
            solutionExplanation="Sin telemetría de accesos operarías a ciegas ante un ataque en curso."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Cifrado, Dependencias y Logs"
            question="¿Qué falla si registras JSON.stringify(req.headers) y JSON.stringify(req.body) en los logs ante cada error 500?"
            options={[
              "Puedes almacenar contraseñas, cookies de sesión y tokens Authorization en texto plano dentro de los logs",
              "Hace que Argon2id sea más lento",
              "Activa automáticamente CORS *",
              "Rompe package-lock.json"
            ]}
            correctIndex={0}
            explanation="Correcto: redacta siempre campos sensibles antes de loguear."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-13" accentColor="blue" objective="Registras eventos útiles de seguridad redactando secretos y PII." />

          {/* CAP 14 */}
          <h2 id="seguridad-ia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 14. Seguridad al integrar IA: Prompt Injection y herramientas
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando tu app envía datos de usuarios a un LLM y le da herramientas o acceso RAG, nacen riesgos nuevos (OWASP LLM Top 10): <strong>Prompt Injection</strong> para extraer datos o disparar herramientas no autorizadas y salida sin sanitizar que cause XSS en el chat.
          </p>
          <CodeBlock
            code={`// Nunca des al LLM acceso directo a funciones sin volver a comprobar permisos de sesión en tu código
async function ejecutarAccionSugeridaPorIA(toolName, args, sesionUsuario) {
  if (toolName === 'ver_factura') {
    return await obtenerFacturaPropia(args.facturaId, sesionUsuario.id); // Anti-IDOR también en Tools
  }
  throw new Error('Herramienta no autorizada');
}`}
            language="javascript"
            title="seguridad_tools_llm.js"
          />
          <MistakeCard
            title="Renderizar Markdown o HTML devuelto por un LLM con innerHTML creyendo que el modelo es confiable"
            language="javascript"
            wrongCode={`divChat.innerHTML = respuestaModelo;`}
            errorText="Un documento resumido por el modelo puede contener payload XSS que el LLM reproduzca."
            fixedCode={`// Renderiza la respuesta de IA con escapes seguros o DOMPurify antes de inyectar HTML`}
            explanation="Trata las salidas de un LLM exactamente igual que entrada externa no confiable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Si conectas un asistente IA a SQL, ¿qué dos defensas obligatorias van en la capa de base de datos?"
            ]}
            solutionCode={`// 1. Usuario SQL de solo lectura sobre vistas limitadas.
// 2. Filtrado obligatorio por tenantId/usuarioId fuera del control del LLM.`}
            language="javascript"
            solutionExplanation="Nunca delegues el control de acceso únicamente al texto del prompt."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-14" accentColor="blue" objective="Integras modelos LLM manteniendo fronteras de acceso y salida limpia." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Checklist de Lanzamiento</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: verificación final pre-producción y fuentes OWASP.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="checklist-produccion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 15. Checklist AppSec antes de producción y recursos OWASP
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de abrir tráfico real revisa esta matriz resumida: cada línea corresponde a uno de los riesgos más explotados en auditorías reales y toma menos de cinco minutos comprobarla por endpoint.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Control</th>
                  <th className="px-4 py-3 font-bold">Verificación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Acceso y Auth</td>
                  <td className="px-4 py-3 text-slate-700">Todas las rutas privadas verifican sesión + dueño (Anti-IDOR)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Datos y Salida</td>
                  <td className="px-4 py-3 text-slate-700">SQL parametrizado, validación Zod con .max(), cabeceras CSP</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Operación</td>
                  <td className="px-4 py-3 text-slate-700">Rate Limit en login, logs redactados, cero secretos en Git</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Cabeceras mínimas recomendadas en next.config.js / Nginx / Express Helmet
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }
];`}
            language="javascript"
            title="cabeceras_produccion.js"
          />
          <MistakeCard
            title="Dejar rutas de prueba (/api/debug, /api/seed) activas en el entorno público de producción"
            language="javascript"
            wrongCode={`if (true) app.get('/api/debug-env', ...)`}
            errorText="Un descuido clásico en entregas rápidas que expone estado interno o bases de datos."
            fixedCode={`// Elimina endpoints de debug antes de desplegar o protégelos en tiempo de build`}
            explanation="Revisa siempre qué rutas compila tu router final."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Toma uno de tus proyectos web actuales y audita sus rutas con los 6 bloques prácticos siguientes."
            ]}
            solutionCode={`// Empieza aplicando el Proyecto 1 (Validador Zod), Proyecto 2 (Cabeceras HTTP) y Proyecto 4 (Anti-IDOR).`}
            language="javascript"
            solutionExplanation="Implementar estos bloques cubre la enorme mayoría de vectores web reales."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Por qué es peligroso delegar la autorización de herramientas de un asistente IA únicamente en el texto del System Prompt?"
            options={[
              "Porque un Prompt Injection puede alterar la conducta lingüística; la autorización real debe validarse siempre en el código del backend",
              "Porque Argon2id cifra el prompt",
              "Porque SameSite=Lax bloquea las APIs LLM",
              "Porque las cookies HttpOnly caducan en 1 segundo"
            ]}
            correctIndex={0}
            explanation="Correcto: los permisos de acceso y pertenencia de datos viven en código determinista del servidor."
          />
          <ChapterCompleteButton guideSlug="seguridad-desarrolladores" chapterId="sd-15" accentColor="blue" objective="Cuentas con un checklist AppSec sólido aplicable a cualquier stack." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 6 Bloques Defensivos Listos para Usar
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Validador de formularios estricto con Zod</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`const ContactoSchema = {
  validar: (body) => {
    const email = String(body?.email ?? '').trim();
    const msg = String(body?.mensaje ?? '').trim();
    if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email) || msg.length < 10 || msg.length > 1000) {
      throw new Error('Entrada inválida');
    }
    return { email, msg };
  }
};`}
              language="javascript"
              title="proyecto_1_validador_entrada.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Middleware de cabeceras HTTP seguras (CSP + HSTS)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function aplicarCabecerasSeguridad(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Content-Security-Policy', "default-src 'self'; object-src 'none'; frame-ancestors 'none'");
}`}
              language="javascript"
              title="proyecto_2_cabeceras_http.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Hash y verificación de contraseñas sin fugas temporales</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto';
export function crearHash(pwd) {
  const salt = randomBytes(16).toString('hex');
  return \`\${salt}:\${scryptSync(pwd, salt, 64).toString('hex')}\`;
}
export function verificarHash(pwd, guardado) {
  const [salt, hex] = guardado.split(':');
  return timingSafeEqual(Buffer.from(hex, 'hex'), scryptSync(pwd, salt, 64));
}`}
              language="javascript"
              title="proyecto_3_hash_seguro.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Guardia Anti-IDOR reutilizable en endpoints REST</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function asegurarPropiedad(recurso, sesion) {
  if (!sesion?.userId) return 401;
  if (!recurso || recurso.ownerId !== sesion.userId) return 403;
  return 200;
}`}
              language="javascript"
              title="proyecto_4_guardia_idor.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Limitador simple en memoria para proteger rutas de login</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const intentos = new Map();
function permitirLogin(ip, max = 5, ventanaMs = 60000) {
  const ahora = Date.now();
  const prev = (intentos.get(ip) || []).filter((t) => ahora - t < ventanaMs);
  if (prev.length >= max) return false;
  intentos.set(ip, [...prev, ahora]);
  return true;
}`}
              language="javascript"
              title="proyecto_5_rate_limiter.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Logger estructurado con redacción automática de PII</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function logSeguro(nivel, evento, meta = {}) {
  const limpio = Object.fromEntries(
    Object.entries(meta).map(([k, v]) => [/pass|secret|token|cookie/i.test(k) ? k : k, /pass|secret|token|cookie/i.test(k) ? '[OCULTO]' : v])
  );
  console.log(JSON.stringify({ ts: new Date().toISOString(), nivel, evento, ...limpio }));
}`}
              language="javascript"
              title="proyecto_6_logger_seguro.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario Técnico de Seguridad AppSec (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600 shrink-0" /> Preguntas Frecuentes sobre Seguridad para Devs
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-blue-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://cheatsheetseries.owasp.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OWASP Cheat Sheet Series — Guías prácticas de AppSec <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://owasp.org/Top10/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OWASP Top 10 Web Application Security Risks <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">MDN Web Docs — Content Security Policy (CSP) y CORS <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Generando secretos de sesión o contraseñas fuertes de prueba?</span>
              <Link href="/herramientas/generador-contrasenas" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Generador de Contraseñas Seguras
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="seguridad-desarrolladores" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Completa Tu Visión con DevSecOps y Pentesting Defensivo
              </h2>
              <p className="text-blue-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Automatiza auditorías SAST/Trivy en tu pipeline CI/CD o aprende a probar tus propias aplicaciones en laboratorio legal con Hacking Ético.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/devsecops-pipeline" className="no-underline bg-white text-blue-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg flex items-center gap-2">
                  DevOps y DevSecOps <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/hacking-etico" className="no-underline bg-blue-700 text-white border border-blue-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2">
                  Hacking Ético <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
