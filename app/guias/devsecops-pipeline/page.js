import Link from 'next/link';
import Image from 'next/image';
import {
  Infinity as InfinityIcon, ChevronLeft, BookOpen, Code, ShieldCheck, HelpCircle,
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
  title: "DevOps, CI/CD y DevSecOps desde Cero: Automatización y Despliegue Seguro (2026)",
  description: "Aprende DevOps, CI/CD y DevSecOps desde cero en 15 capítulos: flujo Git seguro, GitHub Actions, testing, secrets, Gitleaks, Semgrep SAST, dependencias SCA, Trivy, DAST, IaC, Blue-Green/Canary, OIDC y 6 pipelines prácticos.",
  openGraph: {
    title: "DevOps, CI/CD y DevSecOps desde Cero: Automatización y Despliegue Seguro (2026)",
    description: "Curso progresivo en 4 niveles para automatizar pruebas, escaneos de seguridad y despliegues confiables con GitHub Actions y contenedores.",
    url: "https://aldiadetodo.com/guias/devsecops-pipeline",
    type: "article",
    images: [{ url: '/images/guias/devsecops.png' }]
  },
  alternates: { canonical: '/guias/devsecops-pipeline' },
};

const chapters = [
  { id: "01", label: "¿Qué son DevOps, CI/CD y DevSecOps?", href: "#que-es-devsecops" },
  { id: "02", label: "Flujo Git seguro: ramas cortas, PRs y protección de main", href: "#flujo-git-seguro" },
  { id: "03", label: "Tu primer pipeline CI paso a paso con GitHub Actions", href: "#primer-pipeline-ci" },
  { id: "04", label: "Testing automático, linting y Quality Gates", href: "#testing-quality-gates" },
  { id: "05", label: "Variables de entorno, Secrets y principio de mínimo privilegio", href: "#secrets-privilegio" },
  { id: "06", label: "Detección de secretos filtrados con Gitleaks y pre-commit", href: "#gitleaks-secretos" },
  { id: "07", label: "Análisis estático (SAST) con Semgrep y CodeQL", href: "#sast-semgrep-codeql" },
  { id: "08", label: "Dependencias seguras (SCA), lockfiles y gestión de CVEs", href: "#sca-dependencias" },
  { id: "09", label: "Escaneo de contenedores con Trivy y generación de SBOM", href: "#trivy-sbom" },
  { id: "10", label: "Pruebas dinámicas (DAST) y cabeceras HTTP seguras", href: "#dast-cabeceras" },
  { id: "11", label: "Infraestructura como Código (IaC) y revisión con Checkov", href: "#iac-checkov" },
  { id: "12", label: "Estrategias de despliegue: Rolling, Blue-Green y Canary", href: "#estrategias-despliegue" },
  { id: "13", label: "Autenticación sin llaves con OIDC y permisos mínimos", href: "#oidc-sin-llaves" },
  { id: "14", label: "Observabilidad post-despliegue y rollback rápido", href: "#observabilidad-rollback" },
  { id: "15", label: "Ecosistema DevSecOps: GitHub Actions, GitLab CI, OPA y checklist", href: "#ecosistema-devsecops" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Cultura CI/CD y Primer Pipeline",
    subtitle: "Flujo Git protegido, GitHub Actions, testing automático y Secrets",
    chapters: [
      { id: "ds-01", num: "01", label: "DevOps vs CI/CD vs DevSecOps", href: "#que-es-devsecops" },
      { id: "ds-02", num: "02", label: "Ramas y main protegido", href: "#flujo-git-seguro" },
      { id: "ds-03", num: "03", label: "Primer GitHub Actions", href: "#primer-pipeline-ci" },
      { id: "ds-04", num: "04", label: "Tests y Quality Gates", href: "#testing-quality-gates" },
      { id: "ds-05", num: "05", label: "Secrets y mínimo privilegio", href: "#secrets-privilegio" },
    ],
  },
  {
    levelNumber: 2,
    title: "Seguridad Automatizada (Shift Left)",
    subtitle: "Secret scanning, SAST, dependencias SCA, Trivy, SBOM y cabeceras",
    chapters: [
      { id: "ds-06", num: "06", label: "Gitleaks y pre-commit", href: "#gitleaks-secretos" },
      { id: "ds-07", num: "07", label: "SAST: Semgrep y CodeQL", href: "#sast-semgrep-codeql" },
      { id: "ds-08", num: "08", label: "Dependencias y lockfiles", href: "#sca-dependencias" },
      { id: "ds-09", num: "09", label: "Trivy y SBOM", href: "#trivy-sbom" },
      { id: "ds-10", num: "10", label: "DAST y cabeceras HTTP", href: "#dast-cabeceras" },
    ],
  },
  {
    levelNumber: 3,
    title: "Despliegue Seguro y Producción",
    subtitle: "IaC, Blue-Green/Canary, OIDC sin llaves y recuperación rápida",
    chapters: [
      { id: "ds-11", num: "11", label: "IaC y Checkov", href: "#iac-checkov" },
      { id: "ds-12", num: "12", label: "Rolling, Blue-Green, Canary", href: "#estrategias-despliegue" },
      { id: "ds-13", num: "13", label: "OIDC sin llaves fijas", href: "#oidc-sin-llaves" },
      { id: "ds-14", num: "14", label: "Observabilidad y rollback", href: "#observabilidad-rollback" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema DevSecOps",
    subtitle: "Plataformas CI, Policy as Code y lista de salida a producción",
    chapters: [
      { id: "ds-15", num: "15", label: "Ecosistema y checklist", href: "#ecosistema-devsecops" },
    ],
  },
];

const glossaryTerms = [
  { term: "CI (Integración Continua)", definition: "Práctica de compilar y ejecutar pruebas automáticas cada vez que un desarrollador sube código a una rama.", example: "on: [push, pull_request]" },
  { term: "CD (Entrega / Despliegue Continuo)", definition: "Automatización que empaqueta y publica cambios validados hacia staging o producción de forma repetible.", example: "needs: [test, security-scan]" },
  { term: "DevSecOps", definition: "Integrar controles automáticos de seguridad desde el primer commit dentro del propio pipeline CI/CD.", example: "Shift Left Security" },
  { term: "Branch Protection", definition: "Reglas de repositorio que impiden hacer push directo a main sin Pull Request aprobado ni checks verdes.", example: "Require status checks to pass before merging" },
  { term: "Quality Gate", definition: "Umbral automático (tests, linter, cobertura, sin CVE críticos) que detiene un despliegue si falla.", example: "exit 1 si fallan pruebas unitarias" },
  { term: "Secret Scanning", definition: "Escaneo del historial Git para detectar API keys, tokens JWT o claves privadas antes de que lleguen a remoto.", example: "gitleaks detect --source ." },
  { term: "Pre-commit Hook", definition: "Script ligero que corre localmente en tu PC justo antes de completar git commit.", example: "pre-commit run --all-files" },
  { term: "SAST", definition: "Static Application Security Testing: analiza código fuente sin ejecutarlo para hallar inyecciones SQL o XSS.", example: "semgrep --config auto" },
  { term: "SCA", definition: "Software Composition Analysis: audita librerías externas de npm, pip o cargo contra bases públicas de CVEs.", example: "npm audit --audit-level=high" },
  { term: "Lockfile", definition: "Archivo (package-lock.json, pnpm-lock.yaml, Cargo.lock) que congela versiones exactas y hashes de dependencias.", example: "npm ci" },
  { term: "CVE", definition: "Identificador estandarizado público de una vulnerabilidad conocida en software o librerías.", example: "CVE-2024-3094" },
  { term: "Trivy", definition: "Escáner open-source que detecta vulnerabilidades en imágenes Docker, archivos lockfile y manifiestos K8s.", example: "trivy image --severity HIGH,CRITICAL mi-app:1.0" },
  { term: "SBOM", definition: "Software Bill of Materials: inventario formal legible por máquina con todos los paquetes dentro de un artefacto.", example: "CycloneDX / SPDX JSON" },
  { term: "DAST", definition: "Dynamic Application Security Testing: prueba la aplicación corriendo enviando peticiones HTTP para hallar fallos reales.", example: "OWASP ZAP baseline scan" },
  { term: "IaC (Infraestructura como Código)", definition: "Definir servidores, redes y permisos en archivos versionados (Terraform, Bicep) en lugar de clics manuales.", example: "checkov -d ./terraform" },
  { term: "OIDC (OpenID Connect)", definition: "Autenticación federada que otorga credenciales temporales a tu pipeline CI sin guardar claves fijas en Secrets.", example: "permissions: { id-token: write }" },
  { term: "Blue-Green Deploy", definition: "Estrategia que levanta una copia nueva completa (Green) junto a la actual (Blue) y cambia el tráfico de golpe tras validarla.", example: "Switch de balanceador 100% -> Green" },
  { term: "Canary Deploy", definition: "Despliegue progresivo que envía primero un 5 % o 10 % de usuarios a la nueva versión antes de escalar al 100 %.", example: "Peso 95% v1 / 5% v2" },
];

const faqs = [
  {
    q: "¿DevSecOps significa bloquear cada Pull Request si una librería tiene un aviso menor?",
    a: "No. Bloquear por cualquier alerta de gravedad baja o informativa provoca fatiga de alertas y hace que el equipo se salte controles. Define reglas claras: falla el build por secretos filtrados, SAST de alta confianza o vulnerabilidades CRITICAL/HIGH con fix disponible; registra lo menor como deuda técnica."
  },
  {
    q: "¿Por qué usar npm ci en CI en lugar de npm install?",
    a: "npm install puede actualizar versiones dentro de rangos semver y modificar package-lock.json silenciosamente. npm ci instala exactamente lo que dicta el lockfile verificando integridad y borra node_modules previo, garantizando builds reproducibles."
  },
  {
    q: "Si subí por error una API key al historial de Git y luego la borré en otro commit, ¿ya estoy a salvo?",
    a: "Nunca. Git conserva todos los commits anteriores en su historial y cualquiera con acceso al repositorio puede leerla. Lo primero es revocar/rotar esa clave en el proveedor inmediatamente, y luego limpiar el historial."
  },
  {
    q: "¿Qué diferencia hay entre SAST y DAST?",
    a: "SAST inspecciona tu código fuente sin arrancarlo (caja blanca: detecta patrones inseguros en funciones). DAST prueba tu app ya ejecutándose desde fuera (caja negra: revisa cabeceras HTTP, cookies sin HttpOnly, rutas expuestas)."
  },
  {
    q: "¿Cómo empiezo con CI/CD si soy desarrollador solo o un equipo pequeño?",
    a: "Crea hoy un archivo .github/workflows/ci.yml de 20 líneas que corra linter + tests en cada Pull Request. Luego añade Gitleaks para secretos y npm audit/Trivy. No necesitas instalar 12 herramientas desde el primer día."
  },
  {
    q: "¿Por qué es mejor OIDC que guardar AWS_ACCESS_KEY_ID en GitHub Secrets?",
    a: "Las llaves estáticas nunca caducan salvo que alguien las rote manualmente. Con OIDC, GitHub firma un token efímero válido solo unos minutos y únicamente para ese repositorio y rama específica."
  },
  {
    q: "¿Por qué conviene fijar las acciones de GitHub por hash SHA en lugar de @v4?",
    a: "Un tag como @v4 puede moverse si el autor sufre un secuestro de cuenta (supply chain attack). Apuntar al commit SHA completo (uses: actions/checkout@<sha>) congela exactamente el código que revisaste."
  },
  {
    q: "¿Cuándo elegir Blue-Green frente a Canary?",
    a: "Blue-Green es simple de razonar y permite rollback instantáneo cambiando el puntero del balanceador, aunque cuesta el doble de recursos mientras conviven ambos entornos. Canary reduce riesgo exponiendo solo al 5 % inicial de tráfico cuando ya tienes métricas buenas."
  }
];

export default function GuiaDevSecOpsCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'DevOps, CI/CD y DevSecOps desde Cero: Automatización y Despliegue Seguro (2026)',
    description: 'Guía progresiva en 15 capítulos sobre GitHub Actions, testing, detección de secretos, SAST, SCA, Trivy, SBOM, IaC, OIDC y 6 pipelines prácticos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-04-09',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/devsecops-pipeline',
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
            <div className="w-20 h-20 bg-slate-800 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-slate-300 rotate-3 border-4 border-white">
              <InfinityIcon className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            DevOps, CI/CD y DevSecOps desde Cero: <span className="text-slate-700">Pipelines Seguros</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Automatiza tus pruebas, bloquea secretos filtrados y despliega sin miedo en 15 capítulos prácticos: de tu primer archivo GitHub Actions hasta Gitleaks, Semgrep, Trivy, OIDC y 6 workflows reales listos para usar.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-slate-700" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-slate-700" /> GitHub Actions + YAML</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-slate-700" /> 6 pipelines + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Lock className="w-4 h-4 text-slate-700" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="DevOps, CI/CD y DevSecOps desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/devsecops.png" alt="Guía completa de DevOps, CI/CD y DevSecOps desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-slate-600 pl-6 bg-slate-100/70 py-6 rounded-r-3xl pr-6">
            Desplegar un viernes a mano subiendo archivos por FTP da vértigo porque cualquier olvido rompe producción; un pipeline CI/CD convierte cada entrega en una secuencia automática verificada por tests y controles de seguridad antes de tocar a un solo usuario.
          </p>

          <GuideProgressIndex guideSlug="devsecops-pipeline" levels={levels} accentColor="slate" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Cultura CI/CD y Primer Pipeline</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: flujo Git protegido, GitHub Actions, tests y manejo de secretos.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-devsecops" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <InfinityIcon className="w-8 h-8 text-slate-700 shrink-0" /> 1. ¿Qué son DevOps, CI/CD y DevSecOps?
          </h2>
          <p>
            <strong>Introducción:</strong> <strong>DevOps</strong> une desarrollo y operaciones bajo automatización compartida; <strong>CI/CD</strong> es el motor práctico que prueba y despliega cada cambio; y <strong>DevSecOps</strong> ("Shift Left") mueve las revisiones de seguridad al inicio —cuando arreglar un fallo cuesta 5 minutos en un PR— en vez de descubrirlo tras desplegar.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Etapa</th>
                  <th className="px-4 py-3 font-bold">Pregunta que responde</th>
                  <th className="px-4 py-3 font-bold">Herramienta típica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1. Pre-commit</td>
                  <td className="px-4 py-3 text-slate-700">¿Estoy a punto de subir una API key?</td>
                  <td className="px-4 py-3 text-slate-600">Gitleaks + pre-commit</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">2. CI (Pull Request)</td>
                  <td className="px-4 py-3 text-slate-700">¿Compila, pasa tests y no introduce fallos?</td>
                  <td className="px-4 py-3 text-slate-600">GitHub Actions, Vitest, Semgrep</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">3. CD (Despliegue)</td>
                  <td className="px-4 py-3 text-slate-700">¿La imagen es limpia y el servicio responde?</td>
                  <td className="px-4 py-3 text-slate-600">Trivy, OIDC, Healthcheck</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Ciclo moderno resumido en una sola historia:
# git push feature/login -> CI corre lint + tests + Semgrep -> PR aprobado -> merge a main -> CD publica`}
            language="bash"
            title="flujo_cicd_resumen.sh"
          />
          <MistakeCard
            title="Dejar la auditoría de seguridad como un paso manual antes de lanzar una vez al trimestre"
            language="bash"
            wrongCode={`# Lanzar 40 funcionalidades seguidas sin escaneos y auditar el viernes antes de salir`}
            errorText="Acumula docenas de cambios riesgosos difíciles de rastrear."
            fixedCode={`# Ejecuta comprobaciones ligeras en cada Pull Request automáticamente`}
            explanation="Automatizar en cada PR distribuye la seguridad en pasos pequeños e indoloros."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Diferencia con tus palabras CI (Integración Continua) de CD (Entrega/Despliegue Continuo)."
            ]}
            solutionCode={`// CI = compilar y validar automáticamente cada cambio integrado al repositorio.
// CD = empaquetar y publicar de forma automatizada y repetible hacia un entorno.`}
            language="javascript"
            solutionExplanation="CI protege la calidad del repositorio; CD entrega valor al usuario sin rituales manuales."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-01" accentColor="slate" objective="Comprendes qué automatiza CI/CD y por qué integrar seguridad desde el commit." />

          {/* CAP 2 */}
          <h2 id="flujo-git-seguro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-slate-700 shrink-0" /> 2. Flujo Git seguro: ramas cortas, PRs y protección de main
          </h2>
          <p>
            <strong>Introducción:</strong> Ningún pipeline sirve si cualquiera puede hacer <code>git push origin main --force</code> saltándose las pruebas. Proteger la rama principal obliga a que todo cambio nazca en una rama corta y entre únicamente vía Pull Request con checks en verde.
          </p>
          <CodeBlock
            code={`# Flujo limpio de trabajo diario con ramas cortas
git switch -c feat/validacion-pagos
git add src/pagos.js tests/pagos.test.js
git commit -m "feat: validar monto positivo en cobros"
git push -u origin feat/validacion-pagos`}
            language="bash"
            title="flujo_ramas_cortas.sh"
          />
          <CodeBlock
            code={`# .github/CODEOWNERS: exige revisión de seguridad al tocar workflows o auth
/.github/workflows/ @equipo-plataforma
/src/auth/          @equipo-seguridad`}
            language="bash"
            title="CODEOWNERS"
          />
          <MistakeCard
            title="Trabajar con ramas vivas de 4 semanas o desactivar Branch Protection para 'ir rápido'"
            language="bash"
            wrongCode={`git push origin main --force`}
            errorText="Sobrescribe historia compartida y esquiva tests y revisiones de seguridad."
            fixedCode={`# Activa Branch Protection en GitHub: exigir PR + al menos 1 status check verde en main`}
            explanation="Los controles solo funcionan cuando no se pueden apagar con un push directo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Enumera 2 reglas clave que debes activar en Branch Protection sobre la rama main."
            ]}
            solutionCode={`// 1. Require a pull request before merging (impedir push directo).
// 2. Require status checks to pass (ej. job 'test-and-lint').`}
            language="javascript"
            solutionExplanation="Con esas dos reglas nadie rompe la rama principal accidentalmente."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-02" accentColor="slate" objective="Estructuras ramas cortas y proteges main con checks obligatorios." />

          {/* CAP 3 */}
          <h2 id="primer-pipeline-ci" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-slate-700 shrink-0" /> 3. Tu primer pipeline CI paso a paso con GitHub Actions
          </h2>
          <p>
            <strong>Introducción:</strong> En GitHub Actions un workflow es un archivo YAML dentro de <code>.github/workflows/</code>. Tiene tres piezas: <strong>on</strong> (cuándo se dispara), <strong>jobs</strong> (máquinas donde corre) y <strong>steps</strong> (comandos exactos).
          </p>
          <CodeBlock
            code={`name: CI Basico
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  calidad:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"
      - run: npm ci
      - run: npm run lint
      - run: npm test`}
            language="yaml"
            title=".github/workflows/ci.yml"
          />
          <CodeBlock
            code={`# Matriz para probar automáticamente en múltiples versiones de Node o Python
strategy:
  matrix:
    node-version: ["20", "22"]`}
            language="yaml"
            title="matriz_versiones.yaml"
          />
          <MistakeCard
            title="Dar permisos de escritura totales por defecto al GITHUB_TOKEN en todos los workflows"
            language="yaml"
            wrongCode={`# No definir bloque permissions en repos antiguos -> token hereda write-all`}
            errorText="Un script de terceros comprometido podría escribir código o crear releases."
            fixedCode={`permissions:
  contents: read`}
            explanation="Declara siempre el mínimo privilegio arriba del workflow y sube permisos solo en el job que publique."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "¿En qué carpeta exacta del repositorio debe guardarse todo workflow de GitHub Actions?"
            ]}
            solutionCode={`// .github/workflows/nombre-del-archivo.yml`}
            language="bash"
            solutionExplanation="GitHub únicamente detecta archivos YAML colocados directamente en .github/workflows/."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-03" accentColor="slate" objective="Creas workflows reales de GitHub Actions con caché de dependencias y permisos mínimos." />

          {/* CAP 4 */}
          <h2 id="testing-quality-gates" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 4. Testing automático, linting y Quality Gates
          </h2>
          <p>
            <strong>Introducción:</strong> Un <strong>Quality Gate</strong> es una puerta automática que detiene el pipeline si el código no cumple estándares básicos: formato consistente, cero errores de tipos, pruebas unitarias pasando y build limpio.
          </p>
          <CodeBlock
            code={`# En package.json: scripts claros para correr localmente y en CI por igual
{
  "scripts": {
    "lint": "eslint . --max-warnings=0",
    "test": "vitest run",
    "build": "next build"
  }
}`}
            language="json"
            title="scripts_quality_gate.json"
          />
          <CodeBlock
            code={`# Si cualquier paso devuelve código de salida != 0, GitHub detiene el job
- name: Verificar Quality Gate completo
  run: |
    npm run lint
    npm test
    npm run build`}
            language="yaml"
            title="job_quality_gate.yaml"
          />
          <MistakeCard
            title="Añadir || true o continue-on-error: true en pruebas críticas para ver el check en verde"
            language="yaml"
            wrongCode={`- run: npm test || true`}
            errorText="Oculta tests rotos y convierte el CI en decoración falsa."
            fixedCode={`- run: npm test # si falla un test real, corrígelo antes de hacer merge`}
            explanation="Solo usa continue-on-error en jobs informativos opcionales, nunca en gates de calidad o seguridad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "¿Qué ocurre en GitHub Actions cuando añadimos --max-warnings=0 a ESLint dentro de un step?"
            ]}
            solutionCode={`// Si hay un solo warning, ESLint sale con código 1 y el Quality Gate bloquea el merge hasta corregirlo.`}
            language="bash"
            solutionExplanation="Evita acumular cientos de advertencias ignoradas con el paso de los meses."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-04" accentColor="slate" objective="Implementas Quality Gates reales con lint, tests y build reproducibles." />

          {/* CAP 5 */}
          <h2 id="secrets-privilegio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-slate-700 shrink-0" /> 5. Variables de entorno, Secrets y principio de mínimo privilegio
          </h2>
          <p>
            <strong>Introducción:</strong> Tu pipeline diferencia dos cosas: configuración pública (<code>vars</code>: URLs públicas, puerto, entorno) y credenciales sensibles (<code>secrets</code>: tokens de despliegue, llaves de firma), ocultadas en los logs automáticamente.
          </p>
          <CodeBlock
            code={`steps:
  - name: Usar secreto únicamente en el paso que lo necesita
    env:
      DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
      API_URL: \${{ vars.STAGING_API_URL }}
    run: ./scripts/deploy.sh`}
            language="yaml"
            title="secrets_por_step.yaml"
          />
          <CodeBlock
            code={`# Exportar variables paso a paso sin usar archivos temporales inseguros
echo "RELEASE_TAG=\${{ github.sha }}" >> "$GITHUB_ENV"`}
            language="bash"
            title="github_env_seguro.sh"
          />
          <MistakeCard
            title="Imprimir variables de entorno completas (env / printenv) o interpolar inputs de PR directo en run:"
            language="yaml"
            wrongCode={`run: echo "Título PR: \${{ github.event.pull_request.title }}"`}
            errorText="Un atacante puede abrir un PR cuyo título contenga '; curl ...' (Script Injection en CI)."
            fixedCode={`env:
  PR_TITLE: \${{ github.event.pull_request.title }}
run: echo "Título PR: $PR_TITLE"`}
            explanation="Pasa siempre datos no confiables (títulos de PR, nombres de rama) mediante variables env, nunca interpolados directo en run:."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Corrige este step vulnerable: run: echo 'Autor: ${{ github.actor }}' pasándolo por env:"
            ]}
            solutionCode={`env:
  ACTOR: \${{ github.actor }}
run: echo "Autor: $ACTOR"`}
            language="yaml"
            solutionExplanation="La shell trata la variable env como dato literal sin evaluarla como comando."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos CI/CD"
            question="¿Por qué debes usar npm ci en GitHub Actions en vez de npm install?"
            options={[
              "Instala exactamente las versiones del lockfile package-lock.json de forma limpia y reproducible",
              "Porque npm ci salta todos los scripts de ESLint",
              "Porque cifra los secrets en Base64",
              "Porque evita usar caché de GitHub"
            ]}
            correctIndex={0}
            explanation="Correcto: npm ci garantiza el mismo árbol exacto de dependencias en tu laptop y en CI."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-05" accentColor="slate" objective="Gestionas Secrets de forma segura previniendo Script Injection en workflows." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Seguridad Automatizada (Shift Left)</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: Gitleaks, Semgrep SAST, dependencias SCA, Trivy y DAST.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="gitleaks-secretos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 6. Detección de secretos filtrados con Gitleaks y pre-commit
          </h2>
          <p>
            <strong>Introducción:</strong> Basta un descuido subiendo un archivo <code>.env</code> o una clave de Stripe para que bots automáticos la encuentren en segundos tras un push público. <strong>Gitleaks</strong> escanea tu repositorio tanto localmente en <code>pre-commit</code> como en CI.
          </p>
          <CodeBlock
            code={`# .pre-commit-config.yaml en la raíz del proyecto
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.21.2
    hooks:
      - id: gitleaks`}
            language="yaml"
            title="precommit_gitleaks.yaml"
          />
          <CodeBlock
            code={`# Escaneo manual o en CI sobre todo el historial Git
gitleaks detect --source . --verbose --redact`}
            language="bash"
            title="ejecutar_gitleaks.sh"
            output={`no leaks found (scanned 42 commits)`}
          />
          <MistakeCard
            title="Ignorar secretos filtrados en ramas viejas pensando que borrar el archivo basta"
            language="bash"
            wrongCode={`git rm .env && git commit -m "quitar secreto"`}
            errorText="El commit anterior sigue conteniendo la clave completa en el historial."
            fixedCode={`# 1. Revoca y rota la clave inmediatamente en el proveedor. 2. Limpia el historial si es imprescindible.`}
            explanation="Toda credencial que tocó un repositorio remoto debe darse por comprometida y rotarse de inmediato."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "¿Qué ventaja aporta poner Gitleaks en .pre-commit-config.yaml además de en GitHub Actions?"
            ]}
            solutionCode={`// Bloquea el commit en tu propia máquina antes de que la clave salga siquiera por internet hacia GitHub.`}
            language="javascript"
            solutionExplanation="Prevenir la fuga localmente evita tener que rotar llaves y limpiar historiales después."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-06" accentColor="slate" objective="Instalas detección temprana de secretos con Gitleaks y pre-commit." />

          {/* CAP 7 */}
          <h2 id="sast-semgrep-codeql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-slate-700 shrink-0" /> 7. Análisis estático (SAST) con Semgrep y CodeQL
          </h2>
          <p>
            <strong>Introducción:</strong> Mientras los linters cuidan estilo, las herramientas <strong>SAST</strong> (como <strong>Semgrep</strong> o <strong>CodeQL</strong>) entienden flujo de datos en tu código y detectan peligros reales como consultas SQL concatenadas, <code>eval()</code> inseguro o uso de algoritmos débiles como MD5 para contraseñas.
          </p>
          <CodeBlock
            code={`# En GitHub Actions: correr Semgrep rápido sobre cada Pull Request
semgrep-scan:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - name: Analizar código con Semgrep
      uses: semgrep/semgrep-action@v1`}
            language="yaml"
            title="job_semgrep_sast.yaml"
          />
          <CodeBlock
            code={`# Ejemplo de regla personalizada Semgrep (bloquea eval dinámico en JS/TS)
rules:
  - id: evitar-eval
    pattern: eval(...)
    message: "Evita eval() con entradas dinámicas"
    languages: [javascript, typescript]
    severity: ERROR`}
            language="yaml"
            title="regla_semgrep.yaml"
          />
          <MistakeCard
            title="Activar 2,000 reglas experimentales de golpe el día uno"
            language="yaml"
            wrongCode={`# Activar paquetes masivos sin filtrar -> 400 falsos positivos el primer lunes`}
            errorText="El equipo ignora los reportes por completo."
            fixedCode={`# Empieza con reglas de alta precisión (owasp-top-ten / default) y revisa solo archivos tocados en el PR`}
            explanation="Reglas concretas y de alta señal generan confianza real entre los desarrolladores."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Cita dos vulnerabilidades comunes que detecta un escáner SAST leyendo tu código fuente."
            ]}
            solutionCode={`// 1. Inyección SQL (concatenar input de usuario en query).
// 2. Uso de dangerouslySetInnerHTML o eval() sin sanitización (XSS / ejecución remota).`}
            language="javascript"
            solutionExplanation="SAST analiza la estructura sintáctica del código en segundos durante el PR."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-07" accentColor="slate" objective="Integras análisis estático SAST de alta señal en tus Pull Requests." />

          {/* CAP 8 */}
          <h2 id="sca-dependencias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 8. Dependencias seguras (SCA), lockfiles y gestión de CVEs
          </h2>
          <p>
            <strong>Introducción:</strong> El 80 % de tu aplicación en producción no es código tuyo sino librerías externas. Con <strong>SCA</strong> (<code>npm audit</code>, Dependabot, Renovate, OSV-Scanner) vigilas vulnerabilidades públicas (CVEs) en tus paquetes sin frenar entregas por falsas alarmas.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Tipo de escaneo</th>
                  <th className="px-4 py-3 font-bold">Qué inspecciona</th>
                  <th className="px-4 py-3 font-bold">Cuándo corre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Secret Scanning</td>
                  <td className="px-4 py-3 text-slate-700">Tokens y llaves en código/commits</td>
                  <td className="px-4 py-3 text-slate-600">Pre-commit + cada push</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">SAST</td>
                  <td className="px-4 py-3 text-slate-700">Tu propio código fuente</td>
                  <td className="px-4 py-3 text-slate-600">Pull Request</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">SCA</td>
                  <td className="px-4 py-3 text-slate-700">Librerías de terceros en lockfiles</td>
                  <td className="px-4 py-3 text-slate-600">PR + cron diario</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Fallar en CI solo ante vulnerabilidades altas o críticas reales de runtime
npm audit --omit=dev --audit-level=high`}
            language="bash"
            title="auditoria_sca.sh"
            output={`found 0 vulnerabilities`}
          />
          <CodeBlock
            code={`# .github/dependabot.yml: PRs semanales ordenados con parches seguros
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"`}
            language="yaml"
            title="dependabot.yml"
          />
          <MistakeCard
            title="Correr npm audit fix --force a ciegas en producción"
            language="bash"
            wrongCode={`npm audit fix --force`}
            errorText="Actualiza paquetes entre versiones mayores incompatibles y rompe tu aplicación."
            fixedCode={`# Revisa qué paquete tiene el CVE, actualiza puntualmente con pruebas CI en un PR de Dependabot/Renovate`}
            explanation="Nunca dejes que una herramienta cambie versiones mayores sin pasar toda la suite de tests."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "¿Por qué se añade --omit=dev al correr npm audit antes de desplegar?"
            ]}
            solutionCode={`// Separa vulnerabilidades que realmente viajan a producción de avisos en herramientas locales de testing/linting.`}
            language="bash"
            solutionExplanation="Ayuda a priorizar lo que afecta de verdad a usuarios finales."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-08" accentColor="slate" objective="Auditas librerías externas con SCA sin romper builds con force." />

          {/* CAP 9 */}
          <h2 id="trivy-sbom" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 9. Escaneo de contenedores con Trivy y generación de SBOM
          </h2>
          <p>
            <strong>Introducción:</strong> Si empaquetas tu app en Docker, la imagen base Linux (Debian, Ubuntu o Alpine) también trae paquetes del sistema operativo. Con <strong>Trivy</strong> escaneas la imagen construida antes de publicarla y generas su inventario <strong>SBOM</strong>.
          </p>
          <CodeBlock
            code={`# Construir imagen y escanear vulnerabilidades CRITICAL/HIGH con parche conocido
docker build -t mi-app:ci .
trivy image --exit-code 1 --severity HIGH,CRITICAL --ignore-unfixed mi-app:ci`}
            language="bash"
            title="trivy_docker_scan.sh"
            output={`mi-app:ci (alpine 3.20) - Total: 0 (HIGH: 0, CRITICAL: 0)`}
          />
          <CodeBlock
            code={`# Generar SBOM estándar CycloneDX en JSON como evidencia de artefacto
trivy image --format cyclonedx --output sbom.cdx.json mi-app:ci`}
            language="bash"
            title="generar_sbom.sh"
          />
          <MistakeCard
            title="Usar imágenes base gigantes sin parchear en lugar de variantes -alpine o distroless"
            language="dockerfile"
            wrongCode={`FROM node:22 # trae centenares de paquetes Linux con decenas de CVEs abiertos`}
            errorText="Aumenta la superficie de ataque y dispara alertas innecesarias en Trivy."
            fixedCode={`FROM node:22-alpine # mínima huella de paquetes y mucho más rápida de descargar`}
            explanation="Menos binarios dentro de la imagen significa menos CVEs que mantener."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "¿Qué evita la bandera --ignore-unfixed en un pipeline con Trivy?"
            ]}
            solutionCode={`// Evita bloquear tus despliegues por CVEs donde aún ni siquiera existe actualización oficial disponible.`}
            language="bash"
            solutionExplanation="Te bloquea solo cuando realmente hay un parche que aplicar."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-09" accentColor="slate" objective="Escaneas imágenes Docker con Trivy y generas SBOMs auditables." />

          {/* CAP 10 */}
          <h2 id="dast-cabeceras" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-slate-700 shrink-0" /> 10. Pruebas dinámicas (DAST) y cabeceras HTTP seguras
          </h2>
          <p>
            <strong>Introducción:</strong> Una app puede pasar pruebas estáticas y aun así olvidarse de cabeceras de seguridad en Nginx/Next.js como <code>Strict-Transport-Security</code> o <code>X-Content-Type-Options</code>. Con chequeos <strong>DAST</strong> automáticos sobre el entorno <em>staging</em> validas la respuesta HTTP real.
          </p>
          <CodeBlock
            code={`# Verificación rápida en CI sobre la URL de staging antes de pasar a producción
curl -sI https://staging.ejemplo.com | grep -iE 'strict-transport|x-content-type|x-frame-options'`}
            language="bash"
            title="verificar_cabeceras_http.sh"
            output={`strict-transport-security: max-age=31536000; includeSubDomains
x-content-type-options: nosniff`}
          />
          <CodeBlock
            code={`// Cabeceras defensivas básicas configuradas en servidor HTTP / Next.js
export const cabecerasSeguridad = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
];`}
            language="javascript"
            title="cabeceras_http_seguras.js"
          />
          <MistakeCard
            title="Apuntar escáneres DAST agresivos contra producción con cuentas de clientes reales"
            language="bash"
            wrongCode={`zap-full-scan.py -t https://produccion-real.com # ¡inunda formularios y genera cargas!`}
            errorText="Puede disparar miles de correos, pedidos falsos o bloqueos WAF."
            fixedCode={`# Ejecuta pruebas DAST únicamente contra tu entorno temporal de staging o preview`}
            explanation="Los escaneos dinámicos siempre corren en staging con datos ficticios."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "¿Para qué protege la cabecera X-Content-Type-Options: nosniff?"
            ]}
            solutionCode={`// Impide que el navegador adivine (MIME sniffing) y ejecute un archivo subido como si fuera script.`}
            language="javascript"
            solutionExplanation="Es una de las defensas HTTP más sencillas y efectivas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Shift Left Security"
            question="¿Qué combinación de herramientas cubre respectivamente: secretos en código, tu código fuente y vulnerabilidades en la imagen Docker?"
            options={[
              "Gitleaks (secretos), Semgrep (SAST) y Trivy (imagen)",
              "ESLint, Vitest y git push",
              "kubectl, Docker Compose y Prettier",
              "npm audit, curl y Rollback"
            ]}
            correctIndex={0}
            explanation="Exacto: cada herramienta cubre una capa distinta sin solaparse innecesariamente."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-10" accentColor="slate" objective="Verificas respuestas y cabeceras HTTP reales en staging con DAST." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Despliegue Seguro y Producción</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: IaC, estrategias Blue-Green/Canary, OIDC y rollback.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="iac-checkov" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 11. Infraestructura como Código (IaC) y revisión con Checkov
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando creas buckets, redes o clústeres usando archivos Terraform o YAML (<strong>IaC</strong>), puedes auditar esa infraestructura igual que auditas código: herramientas como <strong>Checkov</strong> detectan antes de aplicar si dejaste un bucket público o cifrado apagado.
          </p>
          <CodeBlock
            code={`# Escanear manifiestos Terraform y Kubernetes antes de hacer apply
checkov -d ./infra --framework terraform kubernetes --compact`}
            language="bash"
            title="escanear_iac_checkov.sh"
            output={`Passed checks: 24, Failed checks: 0`}
          />
          <CodeBlock
            code={`# Flujo seguro de IaC: plan en PR, apply únicamente tras aprobación en main
terraform fmt -check
terraform validate
terraform plan -out=tfplan`}
            language="bash"
            title="terraform_pr_check.sh"
          />
          <MistakeCard
            title="Modificar reglas de firewall a mano en la consola cloud mientras tienes Terraform"
            language="bash"
            wrongCode={`# Abrir puerto 22 en consola web -> próximo terraform apply lo borra o causa drift`}
            errorText="Genera desincronización (configuration drift) entre lo documentado y la nube real."
            fixedCode={`# Todo ajuste de infraestructura se edita en Git y pasa por plan -> revisión -> apply`}
            explanation="Mantener Git como fuente única evita sorpresas cuando otro compañero ejecuta plan."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "¿Por qué resulta tan útil correr Checkov o Trivy config en el Pull Request de infraestructura?"
            ]}
            solutionCode={`// Detecta configuraciones peligrosas (ej. puertos abiertos al mundo o cifrado desactivado) antes de crear recursos reales en la nube.`}
            language="javascript"
            solutionExplanation="Aplica el principio Shift Left también a redes, discos y permisos cloud."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-11" accentColor="slate" objective="Auditas tu infraestructura como código antes de aplicarla en la nube." />

          {/* CAP 12 */}
          <h2 id="estrategias-despliegue" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-slate-700 shrink-0" /> 12. Estrategias de despliegue: Rolling, Blue-Green y Canary
          </h2>
          <p>
            <strong>Introducción:</strong> Apagar el servidor viejo y subir el nuevo deja cortes de segundos o minutos. Existen tres estrategias modernas sin tiempo muerto con distintos niveles de control ante errores inesperados.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Estrategia</th>
                  <th className="px-4 py-3 font-bold">Cómo funciona</th>
                  <th className="px-4 py-3 font-bold">Velocidad de rollback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Rolling Update</td>
                  <td className="px-4 py-3 text-slate-700">Reemplaza réplicas una a una (defecto en K8s)</td>
                  <td className="px-4 py-3 text-slate-600">Media (unos minutos)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Blue-Green</td>
                  <td className="px-4 py-3 text-slate-700">Levanta versión nueva aparte y cambia tráfico 100 %</td>
                  <td className="px-4 py-3 text-slate-600">Instantánea (segundos)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Canary</td>
                  <td className="px-4 py-3 text-slate-700">Prueba v2 con 5 % del tráfico antes de ampliar al 100 %</td>
                  <td className="px-4 py-3 text-slate-600">Instantánea y con menor impacto</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# En despliegue con Vercel o Cloud Run: promover alias solo tras pasar smoke test
curl -f https://preview-deploy.ejemplo.com/healthz
# Si pasa el curl, entonces se apunta el dominio principal a ese despliegue`}
            language="bash"
            title="smoke_antes_promover.sh"
          />
          <MistakeCard
            title="Lanzar una migración que borra una columna de base de datos junto con el despliegue Blue-Green"
            language="sql"
            wrongCode={`ALTER TABLE usuarios DROP COLUMN telefono; -- mientras Blue sigue leyendo telefono`}
            errorText="Blue empieza a lanzar errores 500 al instante y ya no puedes volver atrás."
            fixedCode={`# Haz cambios de BD retrocompatibles primero (Expand) y borra columnas viejas después (Contract)`}
            explanation="El código v1 y v2 deben poder convivir con la misma base de datos durante la transición."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Cuál de las 3 estrategias limita el radio de fallo a una pequeña fracción de usuarios si aparece un bug sutil solo con tráfico real?"
            ]}
            solutionCode={`// Canary: expone únicamente al 5%-10% inicial y observa errores/latencia antes de pasar al 100%.`}
            language="javascript"
            solutionExplanation="Ideal cuando tienes buen monitoreo de tasa de errores HTTP 5xx."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-12" accentColor="slate" objective="Eliges entre Rolling, Blue-Green y Canary cuidando compatibilidad de BD." />

          {/* CAP 13 */}
          <h2 id="oidc-sin-llaves" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-slate-700 shrink-0" /> 13. Autenticación sin llaves con OIDC y permisos mínimos
          </h2>
          <p>
            <strong>Introducción:</strong> Guardar claves permanentes de AWS o GCP en GitHub Secrets obliga a rotarlas periódicamente y arriesga filtraciones. Con <strong>OIDC</strong>, el proveedor cloud confía en tokens firmados efímeros emitidos por GitHub exclusivamente para un repo y entorno concretos.
          </p>
          <CodeBlock
            code={`jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    permissions:
      id-token: write
      contents: read
    steps:
      - uses: actions/checkout@v4
      - name: Autenticar con nube mediante OIDC sin llaves fijas
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/github-deploy
          aws-region: us-east-1`}
            language="yaml"
            title="deploy_oidc.yaml"
          />
          <MistakeCard
            title="Dar permiso AdministratorAccess al rol OIDC compartido con ramas no protegidas"
            language="json"
            wrongCode={`// Permitir que cualquier rama de prueba asuma el rol admin de producción`}
            errorText="Un PR de rama externa o descuidado tendría control total sobre toda tu cuenta cloud."
            fixedCode={`// Limita la condición OIDC a environment:production o ref:refs/heads/main y solo permisos de despliegue`}
            explanation="GitHub Environments añade además aprobación manual opcional antes de tocar producción."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "¿Qué permiso específico dentro de permissions necesita un job de GitHub Actions para pedir un token OIDC?"
            ]}
            solutionCode={`permissions:
  id-token: write`}
            language="yaml"
            solutionExplanation="Sin id-token: write el runner no puede generar el JWT firmado para el proveedor cloud."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Despliegue e OIDC"
            question="¿Qué ventaja principal ofrece usar OIDC frente a guardar un AWS_SECRET_ACCESS_KEY permanente en GitHub Secrets?"
            options={[
              "Emite credenciales efímeras válidas solo unos minutos para ese repo/entorno concreto, sin llaves fijas que rotar",
              "Permite hacer push directo a main sin Pull Request",
              "Desactiva HTTPS en el entorno de staging",
              "Elimina la necesidad de pruebas unitarias"
            ]}
            correctIndex={0}
            explanation="Correcto: elimina secretos de larga duración y restringe exactamente qué rama o entorno puede asumir el rol."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-13" accentColor="slate" objective="Conectas tus pipelines a la nube usando OIDC sin llaves estáticas." />

          {/* CAP 14 */}
          <h2 id="observabilidad-rollback" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-slate-700 shrink-0" /> 14. Observabilidad post-despliegue y rollback rápido
          </h2>
          <p>
            <strong>Introducción:</strong> Desplegar no acaba cuando termina el comando de publish. Un buen flujo comprueba durante los primeros minutos que la tasa de errores 5xx y la latencia sigan normales, y cuenta con un comando de <strong>rollback de 1 clic</strong> por si algo se rompe.
          </p>
          <CodeBlock
            code={`# Smoke test posterior al despliegue: falla el job si /health devuelve != 200
for i in 1 2 3; do
  if curl -fsS https://mi-app.com/health; then
    echo "Despliegue verificado correctamente"
    exit 0
  fi
  sleep 5
done
echo "Healthcheck falló: iniciar rollback"
exit 1`}
            language="bash"
            title="smoke_post_deploy.sh"
          />
          <MistakeCard
            title="Invertir 45 minutos depurando producción caída intentando 'arreglar hacia adelante'"
            language="bash"
            wrongCode={`# Mientras miles de usuarios ven error 500, intentar otro cambio apresurado sin tests`}
            errorText="Multiplica el tiempo de caída y suele introducir un segundo fallo."
            fixedCode={`# Haz rollback inmediato a la imagen/versión anterior sana (< 1 minuto) y depura tranquilo en local`}
            explanation="Prioridad número 1: restaurar el servicio con la versión anterior ya probada; prioridad 2: analizar causa raíz."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Describe qué 3 métricas básicas mirar justo 5 minutos después de cada despliegue a producción."
            ]}
            solutionCode={`// 1. Tasa de errores HTTP 5xx.
// 2. Latencia p95 de endpoints críticos.
// 3. Uso de CPU/RAM y estado del endpoint /health.`}
            language="javascript"
            solutionExplanation="Detectar anomalías en 2 minutos evita incidentes prolongados."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-14" accentColor="slate" objective="Verificas salud tras desplegar y ejecutas rollbacks rápidos sin pánico." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema DevSecOps</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: herramientas complementarias, Policy as Code y checklist final.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-devsecops" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-slate-700 shrink-0" /> 15. Ecosistema DevSecOps: GitHub Actions, GitLab CI, OPA y checklist
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque los ejemplos usan GitHub Actions, los mismos pasos aplican igual en <strong>GitLab CI</strong>, <strong>Bitbucket Pipelines</strong> o <strong>Open Policy Agent (OPA)</strong> para validar reglas organizacionales como código (ej. "prohibido desplegar imágenes sin tag de versión ni usuario no-root").
          </p>
          <CodeBlock
            code={`# Ejemplo conceptual de política OPA / Conftest sobre Dockerfile
package main

deny[msg] {
  input[i].Cmd == "user"
  val := input[i].Value
  val[_] == "root"
  msg = "El contenedor no debe ejecutarse como root"
}`}
            language="bash"
            title="politica_opa_dockerfile.rego"
          />
          <MistakeCard
            title="Intentar implementar 10 herramientas de seguridad distintas el mismo fin de semana"
            language="bash"
            wrongCode={`# Instalar Gitleaks + Semgrep + CodeQL + ZAP + Checkov + OPA + Falco sin configurar excepciones`}
            errorText="El pipeline tarda 25 minutos y todos buscan cómo apagarlo."
            fixedCode={`# Adopción progresiva: Mes 1 CI + Gitleaks; Mes 2 SCA + Trivy; Mes 3 OIDC + Smoke tests`}
            explanation="Un pipeline rápido (bajo 4 minutos) que todos respetan vale más que uno perfecto que nadie tolera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Toma los 6 pipelines de la sección siguiente y adapta el Proyecto 1 (.github/workflows/ci.yml) a uno de tus repositorios reales."
            ]}
            solutionCode={`// Copia proyecto_1_ci_basico.yml a .github/workflows/ci.yml y abre un Pull Request de prueba.`}
            language="yaml"
            solutionExplanation="Ver tu primer check verde automático en GitHub fija todo el flujo de por vida."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="Ante una subida brusca de errores HTTP 500 justo tras desplegar la versión 2.4.0, ¿qué acción restaura el servicio más rápido?"
            options={[
              "Ejecutar rollback inmediato hacia la versión 2.3.9 sana y luego depurar con calma en local",
              "Correr npm audit fix --force directamente en el servidor",
              "Desactivar Branch Protection en main",
              "Eliminar todos los archivos lockfile"
            ]}
            correctIndex={0}
            explanation="Correcto: restaurar el último estado conocido como sano prioriza al usuario; investigar la causa viene después."
          />
          <ChapterCompleteButton guideSlug="devsecops-pipeline" chapterId="ds-15" accentColor="slate" objective="Cuentas con mapa completo para automatizar CI/CD y seguridad progresivamente." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-slate-700 shrink-0" /> 6 Pipelines Prácticos Listos para Copiar
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Workflow CI mínimo para proyectos Node/Next.js</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`name: CI Web
on: [pull_request]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "22", cache: "npm" }
      - run: npm ci && npm run lint && npm test && npm run build`}
              language="yaml"
              title="proyecto_1_ci_basico.yml"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Detector automático de secretos con Gitleaks</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`name: Secret Scan
on: [pull_request, push]
permissions:
  contents: read
jobs:
  gitleaks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: gitleaks/gitleaks-action@v2
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}`}
              language="yaml"
              title="proyecto_2_gitleaks_ci.yml"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Auditoría automática de código (SAST) + dependencias</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`name: Security Audit
on:
  pull_request:
  schedule:
    - cron: "0 8 * * 1"
permissions:
  contents: read
jobs:
  sca-sast:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm audit --omit=dev --audit-level=high
      - uses: semgrep/semgrep-action@v1`}
              language="yaml"
              title="proyecto_3_sast_sca.yml"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Build Docker + Trivy Gate + SBOM CycloneDX</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`name: Container Gate
on: [push]
permissions:
  contents: read
jobs:
  docker-sec:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t app:\${{ github.sha }} .
      - uses: aquasecurity/trivy-action@0.28.0
        with:
          image-ref: "app:\${{ github.sha }}"
          exit-code: "1"
          ignore-unfixed: true
          severity: "CRITICAL,HIGH"`}
              language="yaml"
              title="proyecto_4_trivy_container.yml"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Auditoría IaC con Checkov antes de Terraform Apply</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`name: IaC Checkov
on: [pull_request]
permissions:
  contents: read
jobs:
  iac:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: bridgecrewio/checkov-action@v12
        with:
          directory: infra/
          soft_fail: false`}
              language="yaml"
              title="proyecto_5_iac_checkov.yml"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Pipeline CD con OIDC y Smoke Test automático</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`name: Deploy Seguro OIDC
on:
  push:
    branches: [main]
jobs:
  deploy-prod:
    runs-on: ubuntu-latest
    environment: production
    permissions:
      id-token: write
      contents: read
    steps:
      - uses: actions/checkout@v4
      - name: Desplegar y comprobar /health
        run: |
          echo "Desplegando versión \${{ github.sha }}"
          curl -fsS https://mi-app.ejemplo.com/health || exit 1`}
              language="yaml"
              title="proyecto_6_cd_oidc_smoke.yml"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario Técnico de DevOps y DevSecOps (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-slate-700 shrink-0" /> Preguntas Frecuentes sobre DevSecOps y CI/CD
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
              <li><a href="https://docs.github.com/es/actions" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">GitHub Actions Documentation — Workflows, Secrets y OIDC <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://owasp.org/www-project-devsecops-guideline/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OWASP DevSecOps Guideline — Controles SAST, SCA y DAST <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://trivy.dev/docs/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Trivy Documentation — Escaneo de imágenes y SBOM <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Inspeccionando reportes SBOM CycloneDX o salidas JSON de tus pipelines?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="devsecops-pipeline" />

          <div className="bg-slate-900 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Conecta Tu Pipeline con Contenedores y Arquitectura Limpia
              </h2>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Empaqueta tus servicios con Docker y Kubernetes o diseña código testeable con SOLID y Arquitectura Hexagonal.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/kubernetes-escala" className="no-underline bg-white text-slate-900 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-lg flex items-center gap-2">
                  Docker y Kubernetes <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/patrones-diseno" className="no-underline bg-slate-800 text-white border border-slate-600 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-700 transition-all shadow-lg flex items-center gap-2">
                  Arquitectura y Patrones <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
