import Link from 'next/link';
import Image from 'next/image';
import {
  Terminal, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, GitBranch, GitPullRequest, History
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
  title: "Git y GitHub desde Cero: Ramas, Pull Requests y Recuperación Segura (2026)",
  description: "Domina Git y GitHub en 15 capítulos: working tree, staging, commits atómicos, ramas, merge vs rebase, resolución de conflictos, Pull Requests, Git Reflog, SSH y 6 flujos prácticos.",
  openGraph: {
    title: "Git y GitHub desde Cero: Ramas, Pull Requests y Recuperación Segura (2026)",
    description: "Curso práctico en 4 niveles para trabajar en equipo sin miedo a conflictos ni pérdida de código gracias a Git Reflog y buenos Pull Requests.",
    url: "https://aldiadetodo.com/guias/git-github-colaborativo",
    type: "article",
    images: [{ url: '/images/guias/git-github.png' }]
  },
  alternates: { canonical: '/guias/git-github-colaborativo' },
};

const chapters = [
  { id: "01", label: "Qué es Git realmente: instantáneas, working tree y staging", href: "#modelo-mental-git" },
  { id: "02", label: "Configuración inicial, .gitignore y llaves SSH en GitHub", href: "#configuracion-ssh" },
  { id: "03", label: "Commits atómicos, mensajes claros y Convenciones", href: "#commits-atomicos" },
  { id: "04", label: "Inspeccionar la historia: log, diff, show y blame", href: "#inspeccionar-historia" },
  { id: "05", label: "Deshacer cambios locales antes del push sin dañar código", href: "#deshacer-local" },
  { id: "06", label: "Ramas (Branches) rápidas: crear, cambiar y borrar con orden", href: "#ramas-branches" },
  { id: "07", label: "Remotos: origin, fetch frente a pull y sincronización limpia", href: "#remotos-fetch-pull" },
  { id: "08", label: "Merge frente a Rebase: cuándo conservar contexto o linealidad", href: "#merge-vs-rebase" },
  { id: "09", label: "Resolver conflictos línea a línea sin sobrescribir al compañero", href: "#resolver-conflictos" },
  { id: "10", label: "Git Stash y Worktrees: cambiar de tarea sin commits a medias", href: "#stash-worktrees" },
  { id: "11", label: "Pull Requests efectivos: tamaño, descripción y Code Review", href: "#pull-requests" },
  { id: "12", label: "Recuperación de emergencias: git reflog y git revert seguro", href: "#reflog-emergencias" },
  { id: "13", label: "Cazar errores históricos con git bisect y etiquetas de versión", href: "#bisect-tags" },
  { id: "14", label: "GitHub Actions básico: CI automática en cada Pull Request", href: "#github-actions-ci" },
  { id: "15", label: "Flujos en equipo (GitHub Flow vs Trunk-Based) y buenas prácticas", href: "#flujos-equipo" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos y Trabajo Local",
    subtitle: "Tres zonas de Git, llaves SSH, .gitignore, commits atómicos e inspección",
    chapters: [
      { id: "git-01", num: "01", label: "Modelo mental de Git", href: "#modelo-mental-git" },
      { id: "git-02", num: "02", label: "Configuración, ignore y SSH", href: "#configuracion-ssh" },
      { id: "git-03", num: "03", label: "Commits atómicos", href: "#commits-atomicos" },
      { id: "git-04", num: "04", label: "Log, diff y blame", href: "#inspeccionar-historia" },
      { id: "git-05", num: "05", label: "Deshacer cambios locales", href: "#deshacer-local" },
    ],
  },
  {
    levelNumber: 2,
    title: "Ramas, Remotos y Conflictos",
    subtitle: "Branching, fetch vs pull, merge vs rebase, resolución de conflictos y stash",
    chapters: [
      { id: "git-06", num: "06", label: "Ramas en equipo", href: "#ramas-branches" },
      { id: "git-07", num: "07", label: "Fetch, pull y origin", href: "#remotos-fetch-pull" },
      { id: "git-08", num: "08", label: "Merge vs Rebase", href: "#merge-vs-rebase" },
      { id: "git-09", num: "09", label: "Resolver conflictos", href: "#resolver-conflictos" },
      { id: "git-10", num: "10", label: "Stash y Worktrees", href: "#stash-worktrees" },
    ],
  },
  {
    levelNumber: 3,
    title: "Pull Requests, Rescate y CI",
    subtitle: "PRs legibles, Git Reflog tras reset accidental, bisect y GitHub Actions",
    chapters: [
      { id: "git-11", num: "11", label: "Pull Requests y Review", href: "#pull-requests" },
      { id: "git-12", num: "12", label: "Reflog y Revert", href: "#reflog-emergencias" },
      { id: "git-13", num: "13", label: "Git Bisect y Tags", href: "#bisect-tags" },
      { id: "git-14", num: "14", label: "CI en GitHub Actions", href: "#github-actions-ci" },
    ],
  },
  {
    levelNumber: 4,
    title: "Estrategia Colaborativa",
    subtitle: "Modelos de ramificación reales y 6 escenarios prácticos de terminal",
    chapters: [
      { id: "git-15", num: "15", label: "Flujos en equipo", href: "#flujos-equipo" },
    ],
  },
];

const glossaryTerms = [
  { term: "Working Tree", definition: "Carpeta real donde editas tus archivos antes de prepararlos o confirmarlos en el repositorio.", example: "git status muestra modificados" },
  { term: "Staging Area (Index)", definition: "Área intermedia donde seleccionas exactamente qué líneas o archivos entrarán en el próximo commit.", example: "git add -p src/app.js" },
  { term: "Commit", definition: "Instantánea inmutable del proyecto acompañada de autor, fecha, mensaje y puntero al commit padre.", example: "git commit -m 'fix: validar fecha'" },
  { term: "HEAD", definition: "Puntero interno que indica qué rama o commit tienes activo en tu carpeta en este momento.", example: "HEAD -> main" },
  { term: "Branch (Rama)", definition: "Etiqueta ligera y móvil que apunta a un commit específico para desarrollar funciones aisladas.", example: "git switch -c feat/pagos" },
  { term: ".gitignore", definition: "Archivo de reglas para impedir que dependencias, archivos .env o compilados suban al historial.", example: "node_modules/ y .env*" },
  { term: "Remote (origin)", definition: "Copia del repositorio alojada en un servidor como GitHub para sincronizar cambios del equipo.", example: "git remote -v" },
  { term: "Fast-Forward", definition: "Fusión trivial donde la rama base simplemente avanza el puntero porque no hubo commits paralelos.", example: "git merge --ff-only" },
  { term: "Rebase", definition: "Reaplicar tus commits locales uno por uno encima del último estado de otra rama dejando historial lineal.", example: "git rebase origin/main" },
  { term: "Conflicto de fusión", definition: "Situación donde dos ramas editaron la misma línea y Git pide decisión manual antes de cerrar el merge.", example: "<<<<<<< HEAD ... >>>>>>> feat" },
  { term: "Pull Request (PR)", definition: "Solicitud de revisión e integración en GitHub donde otros evalúan tu diff y corren pruebas automáticas.", example: "feat/auth -> main" },
  { term: "git stash", definition: "Pila temporal para apartar cambios sin terminar cuando necesitas atender otra rama de inmediato.", example: "git stash push -m 'wip form'" },
  { term: "git worktree", definition: "Función que permite tener dos ramas distintas abiertas simultáneamente en carpetas separadas del mismo repo.", example: "git worktree add ../hotfix main" },
  { term: "git revert", definition: "Crear un nuevo commit que deshace exactamente el efecto de uno anterior sin reescribir la historia pública.", example: "git revert abc1234" },
  { term: "git reflog", definition: "Bitácora local privada de todos los movimientos de HEAD que permite rescatar commits borrados por reset.", example: "git reflog --date=relative" },
  { term: "git bisect", definition: "Búsqueda binaria automática sobre el historial para identificar el commit exacto que introdujo un bug.", example: "git bisect start HEAD v1.2" },
  { term: "git cherry-pick", definition: "Copiar un commit concreto desde otra rama y aplicarlo en tu rama actual sin fusionar todo el resto.", example: "git cherry-pick 9f8e7d6" },
  { term: "Force with Lease", definition: "Actualización forzada segura (--force-with-lease) que falla si alguien más subió commits nuevos después de tu fetch.", example: "git push --force-with-lease" },
];

const faqs = [
  {
    q: "¿Cuál es la diferencia práctica entre git reset y git revert?",
    a: "git reset mueve el puntero de tu rama hacia atrás reescribiendo historia, por lo que solo es seguro en commits locales que nadie más ha descargado. git revert crea un commit nuevo hacia adelante que anula los cambios anteriores, siendo la única opción recomendada en ramas compartidas como main."
  },
  {
    q: "¿Cómo recupero mi trabajo si ejecuté git reset --hard por error?",
    a: "Mientras no hayas borrado físicamente la carpeta .git ni expirado el recolector de basura, todos tus commits recientes siguen en la bitácora local. Ejecuta git reflog, localiza el hash anterior al reset y crea una rama de rescate con git switch -c rescate <hash>."
  },
  {
    q: "¿Qué conviene más en Pull Requests: merge commit o squash and merge?",
    a: "Squash and merge es muy cómodo para condensar muchos commits experimentales ('fix typo', 'wip') de una rama corta en un único commit limpio dentro de main. Merge commit se prefiere cuando ya cuidaste commits atómicos valiosos que deseas conservar separados."
  },
  {
    q: "¿Cuándo está prohibido usar git rebase?",
    a: "Nunca hagas rebase de commits que ya subiste a una rama compartida con otros desarrolladores (como main, develop o una rama de feature donde colaboran dos personas). Rebase reescribe hashes y genera historiales divergentes dolorosos para el equipo."
  },
  {
    q: "¿Por qué subir un archivo .env a GitHub sigue siendo riesgoso aunque lo borres en el siguiente commit?",
    a: "Porque Git conserva todos los commits previos en su historia. Cualquiera que revise el historial puede leer el secreto antiguo. Si ocurre por error, rota y revoca de inmediato las API keys afectadas en el proveedor."
  },
  {
    q: "¿Qué hace realmente git pull frente a git fetch?",
    a: "git fetch descarga silenciosamente los nuevos commits del servidor sin tocar tus archivos ni tu rama actual. git pull ejecuta fetch seguido automáticamente de un merge (o rebase si está configurado) sobre tu rama de trabajo."
  },
  {
    q: "¿Por qué GitHub pide usar llaves SSH o tokens en lugar de la contraseña de la cuenta?",
    a: "Por seguridad frente a filtraciones de contraseñas y exigencia de autenticación multifactor. Una llave Ed25519 configurada localmente te autentica de forma cómoda en cada git push sin teclear credenciales repetidamente."
  },
  {
    q: "¿Qué tamaño ideal debería tener un Pull Request para recibir buenas revisiones?",
    a: "Entre 150 y 400 líneas modificadas como guía general. Los PRs enormes suelen revisarse por encima por fatiga visual, dejando pasar errores sutiles."
  }
];

export default function GuiaGitGithubColaborativo() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Git y GitHub desde Cero: Ramas, Pull Requests y Recuperación Segura (2026)',
    description: 'Manual completo de 15 capítulos sobre Git local, branching, conflictos, Pull Requests, Git Reflog y automatización CI en GitHub.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/git-github-colaborativo',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-orange-50 to-white py-20 md:py-24 border-b border-orange-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-700 hover:text-orange-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-orange-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-200 rotate-6 border-4 border-white">
              <Terminal className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Git y GitHub desde Cero: <span className="text-orange-600">Ramas, PRs y Rescate</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Deja de memorizar comandos por miedo a romper el repositorio. Aprende cómo funciona Git por dentro en 15 capítulos: commits atómicos, conflictos sin estrés, Reflog y Pull Requests profesionales.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><GitBranch className="w-4 h-4 text-orange-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><GitPullRequest className="w-4 h-4 text-orange-600" /> Ramas, Merge y Rebase</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><History className="w-4 h-4 text-orange-600" /> Reflog + 6 escenarios</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-orange-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Git y GitHub Colaborativo desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/git-github.png" alt="Ilustración de ramas de Git convergiendo en un flujo colaborativo limpio" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-orange-500 pl-6 bg-orange-50/70 py-6 rounded-r-3xl pr-6">
            Una vez entiendes que Git guarda punteros hacia instantáneas y registra cada salto en un diario local llamado Reflog, desaparece el miedo al terminal y colaborar en equipos grandes se vuelve predecible.
          </p>

          <GuideProgressIndex guideSlug="git-github-colaborativo" levels={levels} accentColor="orange" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos y Trabajo Local</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: tres áreas de Git, llaves SSH, commits atómicos, diff y revert local.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="modelo-mental-git" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-orange-600 shrink-0" /> 1. Qué es Git realmente: instantáneas, working tree y staging
          </h2>
          <p>
            <strong>Introducción:</strong> Git no almacena simplemente listas de parches de texto; cada <strong>commit</strong> es una foto completa y ligera del árbol del proyecto en un momento dado. Tu trabajo atraviesa tres zonas: carpeta de trabajo (<strong>Working Tree</strong>), bandeja de preparación (<strong>Staging Area</strong>) e historial permanente (<strong>Repository</strong>).
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Zona en Git</th>
                  <th className="px-4 py-3 font-bold">Propósito</th>
                  <th className="px-4 py-3 font-bold">Comando clave</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Working Tree</td>
                  <td className="px-4 py-3 text-slate-700">Editar y experimentar en archivos locales</td>
                  <td className="px-4 py-3 text-slate-600">git status / git diff</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Staging (Index)</td>
                  <td className="px-4 py-3 text-slate-700">Elegir cambios exactos del próximo commit</td>
                  <td className="px-4 py-3 text-slate-600">git add -p / git diff --staged</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Repository (.git)</td>
                  <td className="px-4 py-3 text-slate-700">Guardar instantánea inmutable con mensaje</td>
                  <td className="px-4 py-3 text-slate-600">git commit -m &quot;...&quot;</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Inicializar repositorio con rama principal moderna llamada main
git init -b main
git status -s`}
            language="bash"
            title="iniciar_repo.sh"
          />
          <CodeBlock
            code={`# Pasar un archivo a staging, revisar el diff exacto y guardar instantánea
git add src/utils.js
git diff --staged
git commit -m "feat: añadir formateador de fechas en español"`}
            language="bash"
            title="ciclo_basico.sh"
          />
          <MistakeCard
            title="Ejecutar git add . a ciegas sin comprobar qué archivos nuevos se colaron"
            language="bash"
            wrongCode={`git add . && git commit -m "cambios varios"`}
            errorText="Acabas subiendo logs temporales, archivos .env o impresiones console.log olvidadas."
            fixedCode={`git status && git add -p # Selecciona bloque por bloque antes de confirmar`}
            explanation="El flag -p convierte tu terminal en una primera auto-revisión de calidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={["¿Qué comando muestra exclusivamente las líneas ya agregadas al Staging Area antes de hacer commit?"]}
            solutionCode={`git diff --staged`}
            language="bash"
            solutionExplanation="Sin --staged, git diff compara solamente cambios aún no añadidos al Index."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-01" accentColor="orange" objective="Dominas las tres zonas de Git y revisas tu diff antes de confirmar." />

          {/* CAP 2 */}
          <h2 id="configuracion-ssh" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 2. Configuración inicial, .gitignore y llaves SSH en GitHub
          </h2>
          <p>
            <strong>Introducción:</strong> Antes del primer push configura tu identidad global, la rama predeterminada <code>main</code>, un archivo <code>.gitignore</code> estricto para secretos y una llave SSH Ed25519 para autenticarte sin fricción.
          </p>
          <CodeBlock
            code={`git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.com"
git config --global init.defaultBranch main
git config --global pull.rebase true`}
            language="bash"
            title="config_global.sh"
          />
          <CodeBlock
            code={`# Generar par de llaves SSH modernas (Ed25519) para GitHub
ssh-keygen -t ed25519 -C "tu@correo.com"
cat ~/.ssh/id_ed25519.pub
# Verificar conexión tras pegar la llave pública en GitHub Settings -> SSH Keys
ssh -T git@github.com`}
            language="bash"
            title="llaves_ssh_ed25519.sh"
          />
          <MistakeCard
            title="Agregar .env al .gitignore después de haberlo incluido en un commit previo"
            language="bash"
            wrongCode={`echo ".env" >> .gitignore # El commit anterior sigue rastreando .env`}
            errorText="Git continúa versionando cambios futuros sobre archivos que ya estaban en el índice."
            fixedCode={`git rm --cached .env && git commit -m "chore: dejar de rastrear .env"`}
            explanation="git rm --cached quita el archivo del índice conservando el archivo real intacto en tu disco."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={["Escribe un .gitignore mínimo para un proyecto Node/Next.js seguro."]}
            solutionCode={`node_modules/\n.next/\n.env*\n!.env.example\n*.log`}
            language="text"
            solutionExplanation="Usar !.env.example comparte la plantilla de variables sin exponer ningún secreto."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-02" accentColor="orange" objective="Configuras Git, .gitignore efectivo y llaves SSH Ed25519." />

          {/* CAP 3 */}
          <h2 id="commits-atomicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 3. Commits atómicos, mensajes claros y Convenciones
          </h2>
          <p>
            <strong>Introducción:</strong> Un <strong>commit atómico</strong> agrupa un único cambio lógico coherente: si mañana necesitas revertir una funcionalidad o explicar por qué existe un cambio de código, un buen mensaje en Conventional Commits cuenta la historia completa en una línea.
          </p>
          <CodeBlock
            code={`# Estructura Conventional Commits recomendada
git commit -m "feat(carrito): aplicar cupón porcentual antes de impuestos"
git commit -m "fix(auth): evitar redirección infinita tras expirar sesión"`}
            language="bash"
            title="conventional_commits.sh"
          />
          <CodeBlock
            code={`# Si olvidaste un archivo justo en el último commit LOCAL (sin push previo)
git add src/carrito.test.js
git commit --amend --no-edit`}
            language="bash"
            title="amend_local.sh"
          />
          <MistakeCard
            title="Juntar refactorizaciones masivas de formato con una corrección urgente en un mismo commit"
            language="text"
            wrongCode={`Commit único: "Arreglar cobro + renombrar 40 archivos + Prettier"`}
            errorText="Si hay un fallo en producción, revertir el commit deshace también el cambio de formato generando conflictos."
            fixedCode={`// Haz un commit aislado solo para el fix y otro commit separado para formato/refactor`}
            explanation="Commits enfocados hacen que bisect, revert y code review sean diez veces más rápidos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={["Transforma el mensaje 'cambios finales martes' en un Conventional Commit útil para corrección de un cálculo de envío."]}
            solutionCode={`fix(checkout): incluir peso volumétrico al calcular tarifa de envío`}
            language="text"
            solutionExplanation="Prefijo fix(ámbito) + verbo en infinitivo centrado en el efecto."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-03" accentColor="orange" objective="Escribes commits atómicos claros y usas amend solo en local." />

          {/* CAP 4 */}
          <h2 id="inspeccionar-historia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <History className="w-8 h-8 text-orange-600 shrink-0" /> 4. Inspeccionar la historia: log, diff, show y blame
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de tocar código ajeno, aprende a leer la historia del archivo. Saber usar <code>git log</code> condensado, ver el detalle de un hash con <code>git show</code> y consultar el contexto de una línea con <code>git blame</code> evita repetir bugs ya resueltos hace meses.
          </p>
          <CodeBlock
            code={`# Historial visual compacto con árbol de ramas y últimas 15 entradas
git log --oneline --graph --decorate -n 15`}
            language="bash"
            title="log_grafico.sh"
          />
          <CodeBlock
            code={`# Ver quién y en qué commit se modificó un archivo entre las líneas 40 y 75
git log -p -n 3 src/pagos.js
git blame -L 40,75 src/pagos.js`}
            language="bash"
            title="blame_linea.sh"
          />
          <MistakeCard
            title="Usar git blame para señalar culpables en lugar de entender contexto histórico"
            language="text"
            wrongCode={`"¿Quién escribió esta línea?" sin leer el mensaje del commit original`}
            errorText="Muchas líneas extrañas obedecen a restricciones de negocio o bugs de terceros documentados en el commit."
            fixedCode={`git show <hash_del_blame> # Lee primero el motivo completo de ese cambio`}
            explanation="La combinación blame + show explica el porqué detrás del código."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={["¿Cómo buscas rápidamente en todo el historial qué commit añadió o borró la función calcularImpuesto?"]}
            solutionCode={`git log -S "calcularImpuesto" --oneline`}
            language="bash"
            solutionExplanation="El flag -S (pickaxe) localiza los commits exactos donde aparece o desaparece una cadena."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-04" accentColor="orange" objective="Navegas el historial de código para comprender contexto previo." />

          {/* CAP 5 */}
          <h2 id="deshacer-local" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 5. Deshacer cambios locales antes del push sin dañar código
          </h2>
          <p>
            <strong>Introducción:</strong> Las versiones recientes de Git separan claramente las operaciones sobre archivos respecto al movimiento de ramas: usa <code>git restore</code> para revertir archivos sucios en local sin arriesgarte a usar comandos heredados confusos.
          </p>
          <CodeBlock
            code={`# Sacar un archivo del staging area manteniendo tus ediciones en el disco
git restore --staged src/config.js

# Descartar cambios no deseados en un archivo concreto (irreversible sobre ese cambio sin commit)
git restore src/experimental.js`}
            language="bash"
            title="git_restore.sh"
          />
          <CodeBlock
            code={`# Deshacer el último commit LOCAL conservando todos los archivos listos para editar
git reset --soft HEAD~1`}
            language="bash"
            title="reset_soft.sh"
          />
          <MistakeCard
            title="Ejecutar git reset --hard cuando solo querías sacar un archivo de staging o editar el mensaje"
            language="bash"
            wrongCode={`git reset --hard HEAD~1 # Borra ediciones del working tree también`}
            errorText="Pierdes horas de código local no confirmado si confundes --soft con --hard."
            fixedCode={`git reset --soft HEAD~1 # O git restore --staged para archivos específicos`}
            explanation="Reserva --hard únicamente cuando estás seguro de querer borrar los cambios locales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={["Hiciste git add sobre dos archivos pero uno era de pruebas. ¿Qué comando lo saca de staging sin borrar su contenido?"]}
            solutionCode={`git restore --staged archivo_pruebas.js`}
            language="bash"
            solutionExplanation="Tus ediciones en disco permanecen intactas para guardarlas después o desecharlas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos de Git"
            question="¿Qué opción de git reset deshace el último commit local manteniendo todos tus cambios intactos y listos en Staging?"
            options={[
              "git reset --soft HEAD~1",
              "git reset --hard HEAD~1",
              "git clean -fdx",
              "git push --force origin main"
            ]}
            correctIndex={0}
            explanation="git reset --soft retrocede la rama un commit conservando los cambios en el área de staging sin borrar archivos."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-05" accentColor="orange" objective="Revocas archivos en staging o commits locales de forma controlada." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ramas, Remotos y Conflictos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: branching paralelo, origin, merge frente a rebase, conflictos y stash.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="ramas-branches" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <GitBranch className="w-8 h-8 text-orange-600 shrink-0" /> 6. Ramas (Branches) rápidas: crear, cambiar y borrar con orden
          </h2>
          <p>
            <strong>Introducción:</strong> Nunca desarrolles nuevas funcionalidades directamente encima de <code>main</code>. Crear una rama específica cuesta menos de un milisegundo en Git y mantiene la rama principal siempre desplegable.
          </p>
          <CodeBlock
            code={`# Crear y moverse a una rama nueva desde el main actualizado
git switch main
git pull
git switch -c feat/busqueda-filtros`}
            language="bash"
            title="crear_rama.sh"
          />
          <CodeBlock
            code={`# Limpiar ramas ya integradas tras fusionar un Pull Request
git switch main
git pull
git branch -d feat/busqueda-filtros`}
            language="bash"
            title="limpiar_rama.sh"
          />
          <MistakeCard
            title="Abrir una nueva rama feat/B estando parado dentro de feat/A sin regresar primero a main"
            language="bash"
            wrongCode={`(en feat/A) git switch -c feat/B`}
            errorText="La nueva tarea hereda commits aún no aprobados de feat/A y complica el Pull Request."
            fixedCode={`git switch main && git pull && git switch -c feat/B`}
            explanation="Sal siempre desde main actualizado salvo que necesites explícitamente depender de feat/A."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={["¿Cuál es la diferencia de seguridad entre git branch -d y git branch -D al borrar una rama?"]}
            solutionCode={`// -d falla con aviso si la rama aún tiene commits sin fusionar.
// -D fuerza el borrado inmediato incluso con trabajo no integrado.`}
            language="bash"
            solutionExplanation="Usa -d por defecto como cinturón de seguridad."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-06" accentColor="orange" objective="Aíslas cada tarea en ramas limpias salidas desde main." />

          {/* CAP 7 */}
          <h2 id="remotos-fetch-pull" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ExternalLink className="w-8 h-8 text-orange-600 shrink-0" /> 7. Remotos: origin, fetch frente a pull y sincronización limpia
          </h2>
          <p>
            <strong>Introducción:</strong> Entender la diferencia entre tu rama local (<code>main</code>), la referencia remota cacheada (<code>origin/main</code>) y el servidor en GitHub aclara por qué a veces Git rechaza un <code>push</code> hasta que actualizas tu base.
          </p>
          <CodeBlock
            code={`# Descargar cambios remotos para inspeccionarlos antes de tocar tu rama
git fetch --prune
git log HEAD..origin/main --oneline`}
            language="bash"
            title="fetch_e_inspeccion.sh"
          />
          <CodeBlock
            code={`# Subir una rama nueva enlazando su upstream para próximos push breves
git push -u origin feat/busqueda-filtros`}
            language="bash"
            title="push_upstream.sh"
          />
          <MistakeCard
            title="Dejar referencias borradas acumuladas localmente en origin/*"
            language="bash"
            wrongCode={`git branch -a # Lista 60 ramas antiguas ya eliminadas en GitHub`}
            errorText="Dificulta saber qué ramas siguen activas en el repositorio del equipo."
            fixedCode={`git fetch --prune # O git config --global fetch.prune true`}
            explanation="Activar prune global mantiene limpia tu lista de referencias remotas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={["¿Qué comando te permite ver qué commits existen en origin/main que aún no tienes integrados en tu rama actual?"]}
            solutionCode={`git fetch origin && git log HEAD..origin/main --oneline`}
            language="bash"
            solutionExplanation="Inspeccionar primero evita sorpresas antes de mezclar cambios."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-07" accentColor="orange" objective="Sincronizas con origin sabiendo qué cambia antes de integrar." />

          {/* CAP 8 */}
          <h2 id="merge-vs-rebase" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <GitPullRequest className="w-8 h-8 text-orange-600 shrink-0" /> 8. Merge frente a Rebase: cuándo conservar contexto o linealidad
          </h2>
          <p>
            <strong>Introducción:</strong> Tanto <code>merge</code> como <code>rebase</code> sirven para incorporar cambios de una rama dentro de otra. Merge crea un commit de unión preservando la bifurcación exacta; Rebase traslada tus commits locales por encima de la rama actualizada dejando un historial lineal.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Operación</th>
                  <th className="px-4 py-3 font-bold">Reescribe historia</th>
                  <th className="px-4 py-3 font-bold">Cuándo elegirla</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">git merge</td>
                  <td className="px-4 py-3 text-slate-700">No</td>
                  <td className="px-4 py-3 text-slate-600">Ramas compartidas por varias personas o integración oficial en main</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">git rebase</td>
                  <td className="px-4 py-3 text-slate-700">Sí (cambia hashes)</td>
                  <td className="px-4 py-3 text-slate-600">Actualizar tu rama privada personal antes de abrir un Pull Request</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Actualizar tu rama personal sobre el último main de origin
git fetch origin
git rebase origin/main`}
            language="bash"
            title="rebase_rama_personal.sh"
          />
          <CodeBlock
            code={`# Tras rebase sobre tu propia rama remota ya subida: usa siempre --force-with-lease
git push --force-with-lease origin feat/busqueda-filtros`}
            language="bash"
            title="force_with_lease.sh"
          />
          <MistakeCard
            title="Usar git push --force sin -with-lease sobre una rama que revisa un compañero"
            language="bash"
            wrongCode={`git push --force origin feat/pago`}
            errorText="Si tu compañero subió una corrección hace dos minutos, la sobrescribes sin aviso."
            fixedCode={`git push --force-with-lease # Aborta si el remoto cambió desde tu último fetch`}
            explanation="Never blind-force: --force-with-lease protege commits ajenos recientes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={["Empiezas un rebase, aparecen muchos conflictos complejos y prefieres abortar para hacerlo con calma más tarde. ¿Qué ejecutas?"]}
            solutionCode={`git rebase --abort`}
            language="bash"
            solutionExplanation="Devuelve el repositorio exactamente al estado previo al rebase."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-08" accentColor="orange" objective="Eliges merge o rebase respetando la regla de ramas compartidas." />

          {/* CAP 9 */}
          <h2 id="resolver-conflictos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 9. Resolver conflictos línea a línea sin sobrescribir al compañero
          </h2>
          <p>
            <strong>Introducción:</strong> Un conflicto no es un error de Git: es Git pidiendo criterio humano porque dos personas editaron las mismas líneas al mismo tiempo. Entender los marcadores <code>{'<<<<<<<'}</code>, <code>{'======='}</code> y <code>{'>>>>>>>'}</code> elimina cualquier pánico.
          </p>
          <CodeBlock
            code={`<<<<<<< HEAD
const IVA = 0.21;
=======
const IVA_GENERAL = 0.21;
const IVA_REDUCIDO = 0.10;
>>>>>>> feat/impuestos`}
            language="javascript"
            title="marcadores_conflicto.js"
          />
          <CodeBlock
            code={`# Después de limpiar manualmente las marcas y verificar pruebas
git add src/impuestos.js
git commit # (o git rebase --continue si estabas haciendo rebase)`}
            language="bash"
            title="cerrar_conflicto.sh"
          />
          <MistakeCard
            title="Hacer clic en 'Accept Current Change' por sistema sin leer lo que trajo la otra rama"
            language="text"
            wrongCode={`Aceptar siempre HEAD a ciegas ante cualquier conflicto en VS Code`}
            errorText="Borras silenciosamente el código del otro compañero causando regresiones."
            fixedCode={`// Lee ambos bloques, combina cuando haga falta y corre los tests tras resolver`}
            explanation="La mitad de conflictos en proyectos reales requieren conservar parte de ambos bloques."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={["Tras resolver conflictos en 3 archivos durante un merge, olvidaste quitar una línea con ======= en uno de ellos. ¿Cómo los detectas antes del commit?"]}
            solutionCode={`git diff --check`}
            language="bash"
            solutionExplanation="git diff --check avisa de inmediato si quedan marcadores de conflicto o espacios sobrantes."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-09" accentColor="orange" objective="Resuelves conflictos combinando código con seguridad y pruebas." />

          {/* CAP 10 */}
          <h2 id="stash-worktrees" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-orange-600 shrink-0" /> 10. Git Stash y Worktrees: cambiar de tarea sin commits a medias
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando estás a mitad de una función y llega un arreglo urgente en producción, tienes dos salidas elegantes: guardar un cajón temporal con <code>git stash -u</code> (incluyendo archivos nuevos) o abrir otra rama en carpeta paralela usando <code>git worktree</code>.
          </p>
          <CodeBlock
            code={`# Guardar trabajo en progreso con nombre descriptivo e incluir archivos sin rastrear (-u)
git stash push -u -m "wip filtro precios"
git stash list
# Recuperar luego aplicando y quitando de la lista
git stash pop`}
            language="bash"
            title="stash_nombrado.sh"
          />
          <CodeBlock
            code={`# Worktree: abrir una rama hotfix en carpeta vecina sin cerrar tus editores ni servidores
git worktree add ../proyecto-hotfix main
# Al terminar el arreglo:
git worktree remove ../proyecto-hotfix`}
            language="bash"
            title="git_worktree.sh"
          />
          <MistakeCard
            title="Acumular 12 entradas anónimas en git stash hasta olvidar qué contenía cada una"
            language="bash"
            wrongCode={`git stash # Repetido semanas enteras sin mensajes ni limpieza`}
            errorText="Mezclas parches caducados cuando por fin intentas recuperar algo."
            fixedCode={`// Usa siempre git stash push -m "..." o crea una rama WIP temporal`}
            explanation="Si el trabajo va a esperar más de un día, una rama privada vale más que un stash."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={["Creaste un archivo nuevo helper.js aún no agregado con git add y ejecutas git stash sin opciones. ¿Se guarda helper.js?"]}
            solutionCode={`// No. Por defecto git stash ignora archivos untracked. Usa git stash push -u para incluirlos.`}
            language="bash"
            solutionExplanation="El flag -u (--include-untracked) protege archivos recién creados."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Ramas y Conflictos"
            question="¿Por qué es peligroso ejecutar git rebase sobre la rama compartida main después de haber subido sus commits a GitHub?"
            options={[
              "Porque reescribe los hashes de commits públicos obligando a todo el equipo a reconciliar historiales divergentes",
              "Porque borra los archivos .gitignore del disco duro",
              "Porque desactiva las llaves SSH en toda la cuenta de GitHub",
              "Porque duplica el tamaño de node_modules"
            ]}
            correctIndex={0}
            explanation="La regla de oro en Git dice: nunca reescribas el historial de ramas compartidas con otros desarrolladores."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-10" accentColor="orange" objective="Cambias de contexto sin ensuciar commits mediante stash y worktrees." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Pull Requests, Rescate y CI</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: calidad de PR, rescate con reflog, git bisect y automatización CI.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="pull-requests" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <GitPullRequest className="w-8 h-8 text-orange-600 shrink-0" /> 11. Pull Requests efectivos: tamaño, descripción y Code Review
          </h2>
          <p>
            <strong>Introducción:</strong> Un Pull Request es una herramienta de comunicación técnica antes que un mero trámite burocrático. Explica el qué, el porqué, qué casos límite probaste y adjunta capturas si cambia interfaz visual.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Estrategia en PR</th>
                  <th className="px-4 py-3 font-bold">Efecto en historial</th>
                  <th className="px-4 py-3 font-bold">Uso recomendado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Squash and Merge</td>
                  <td className="px-4 py-3 text-slate-700">Condensa toda la rama en 1 commit limpio en main</td>
                  <td className="px-4 py-3 text-slate-600">Ramas cortas con varios commits intermedios</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Create a Merge Commit</td>
                  <td className="px-4 py-3 text-slate-700">Conserva cada commit individual y marca el punto de unión</td>
                  <td className="px-4 py-3 text-slate-600">Commits atómicos cuidados y auditoría detallada</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Rebase and Merge</td>
                  <td className="px-4 py-3 text-slate-700">Añade cada commit linealmente encima de main</td>
                  <td className="px-4 py-3 text-slate-600">Equipos con disciplina estricta de commits limpios</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Estrategia en PR</th>
                  <th className="px-4 py-3 font-bold">Historial en main</th>
                  <th className="px-4 py-3 font-bold">Cuándo elegirla</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Squash and Merge</td>
                  <td className="px-4 py-3 text-slate-700">1 commit limpio por PR</td>
                  <td className="px-4 py-3 text-slate-600">Ramas cortas con múltiples commits wip locales</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Create a Merge Commit</td>
                  <td className="px-4 py-3 text-slate-700">Preserva bifurcación y todos los commits</td>
                  <td className="px-4 py-3 text-slate-600">Ramas grandes con commits atómicos bien cuidados</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Rebase and Merge</td>
                  <td className="px-4 py-3 text-slate-700">Lineal sin commit de unión</td>
                  <td className="px-4 py-3 text-slate-600">Equipos estrictos que prefieren historia recta y commits pulidos</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`## Resumen
- Corrige cálculo de zona horaria al programar envíos nocturnos.

## Cómo probar
1. Ejecutar \`npm test\`
2. Crear tarea a las 23:45 UTC-5 y confirmar fecha local correcta.`}
            language="markdown"
            title="plantilla_pr.md"
          />
          <MistakeCard
            title="Abrir Pull Requests gigantes de 2,500 líneas sin descripción ni tests"
            language="text"
            wrongCode={`PR #412: "Avances de toda la semana" (48 archivos tocados)`}
            errorText="Bloqueas la revisión durante días y aumentas drásticamente fallos tras fusionar."
            fixedCode={`// Parte entregas en PRs pequeños y enfocados (150-350 líneas)`}
            explanation="Los PRs pequeños reciben feedback veloz y rara vez introducen regresiones graves."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={["Antes de pedir revisión a un compañero en GitHub, ¿qué dos comprobaciones rápidas conviene hacer tú mismo sobre tu propio PR?"]}
            solutionCode={`// 1) Abrir la pestaña Files Changed en GitHub y revisar el diff completo como revisor externo.
// 2) Confirmar que todos los checks automáticos (lint, build, tests) están en verde.`}
            language="bash"
            solutionExplanation="Detectar tus propios olvidos antes ahorra ida y vuelta al equipo."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-11" accentColor="orange" objective="Redactas Pull Requests claros, revisables y fáciles de aprobar." />

          {/* CAP 12 */}
          <h2 id="reflog-emergencias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <History className="w-8 h-8 text-orange-600 shrink-0" /> 12. Recuperación de emergencias: git reflog y git revert seguro
          </h2>
          <p>
            <strong>Introducción:</strong> Casi nada que haya recibido un <code>commit</code> desaparece inmediatamente en Git. Tu bitácora local <strong>git reflog</strong> registra cada movimiento de <code>HEAD</code> durante semanas, permitiéndote rescatar ramas borradas o resets desafortunados.
          </p>
          <CodeBlock
            code={`# Ver últimos estados de HEAD aunque ya no apunte ninguna rama hacia ellos
git reflog -n 10
# Rescatar el estado previo al error creando una rama nueva
git switch -c rescate-emergencia HEAD@{2}`}
            language="bash"
            title="rescate_reflog.sh"
          />
          <MistakeCard
            title="Intentar arreglar un commit roto en main haciendo reset y push --force sobre main"
            language="bash"
            wrongCode={`git reset --hard HEAD~1 && git push --force origin main`}
            errorText="Rompe las copias locales de todo el equipo y destruye auditoría."
            fixedCode={`git revert <hash_roto> && git push origin main`}
            explanation="En ramas compartidas siempre avanzamos hacia adelante usando git revert."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={["Un compañero borró por error la rama feat/onboarding antes de fusionarla, pero tú hiciste commit allí hace 20 minutos. ¿Cómo la recuperas?"]}
            solutionCode={`git reflog # Identificar último hash de feat/onboarding -> git switch -c feat/onboarding <hash>`}
            language="bash"
            solutionExplanation="Tu repositorio local conserva el registro completo de movimientos de HEAD."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-12" accentColor="orange" objective="Rescatas commits perdidos con reflog y reviertes producción sin destruir historia." />

          {/* CAP 13 */}
          <h2 id="bisect-tags" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 13. Cazar errores históricos con git bisect y etiquetas de versión
          </h2>
          <p>
            <strong>Introducción:</strong> Si algo funcionaba hace 200 commits y hoy falla, revisar uno por uno es inviable. <strong>git bisect</strong> aplica búsqueda binaria para aislar al culpable en unos 8 saltos, mientras los <strong>tags anotados</strong> marcan lanzamientos estables.
          </p>
          <CodeBlock
            code={`# Búsqueda binaria de bug entre versión buena v2.0.0 y HEAD actual roto
git bisect start HEAD v2.0.0
# En cada paso marcas 'git bisect good' o 'git bisect bad'; al hallarlo terminas con:
git bisect reset`}
            language="bash"
            title="bisect_binario.sh"
          />
          <MistakeCard
            title="Olvidar salir del modo bisect después de encontrar el commit problemático"
            language="bash"
            wrongCode={`Seguir programando en estado detached HEAD dejado por bisect`}
            errorText="Tus commits nuevos quedan huérfanos sin pertenecer a ninguna rama."
            fixedCode={`git bisect reset # Te devuelve siempre a tu rama original`}
            explanation="Verifica con git status si sigues en una rama con nombre antes de editar código."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={["¿Cómo creas una etiqueta anotada de lanzamiento v2.4.0 y la subes a GitHub?"]}
            solutionCode={`git tag -a v2.4.0 -m "Release v2.4.0"\ngit push origin v2.4.0`}
            language="bash"
            solutionExplanation="Las etiquetas anotadas guardan autor, fecha y mensaje oficial del release."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-13" accentColor="orange" objective="Localizas regresiones con bisect y etiquetas versiones claras." />

          {/* CAP 14 */}
          <h2 id="github-actions-ci" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 14. GitHub Actions básico: CI automática en cada Pull Request
          </h2>
          <p>
            <strong>Introducción:</strong> Protege la rama <code>main</code> con reglas en GitHub (Branch Protection) exigiendo al menos una revisión aprobada y un flujo automático de <strong>Integración Continua (CI)</strong> que ejecute linter y pruebas en cada PR.
          </p>
          <CodeBlock
            code={`name: CI Pull Requests
on:
  pull_request:
    branches: [ main ]
jobs:
  verificar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '22', cache: 'npm' }
      - run: npm ci && npm run lint && npm test`}
            language="yaml"
            title="ci_pull_request.yml"
          />
          <MistakeCard
            title="Usar acciones de terceros sin fijar versión ni revisar permisos en GITHUB_TOKEN"
            language="yaml"
            wrongCode={`permissions: write-all`}
            errorText="Concede escritura innecesaria al token automático durante ejecuciones de PRs."
            fixedCode={`permissions:\n  contents: read`}
            explanation="Principio de mínimo privilegio también dentro de tus pipelines de CI."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={["¿Por qué usamos npm ci en lugar de npm install dentro de GitHub Actions?"]}
            solutionCode={`// npm ci instala versiones exactas desde package-lock.json, es más rápido y falla si alguien olvidó actualizar el lockfile.`}
            language="bash"
            solutionExplanation="Garantiza builds reproducibles idénticos entre máquinas y servidor CI."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Rescate y CI"
            question="Un commit ya fusionado y publicado en la rama compartida main rompió la pasarela de pagos. ¿Qué comando corrige main de manera segura?"
            options={[
              "git revert <hash> seguido de git push origin main",
              "git reset --hard HEAD~1 y git push --force origin main",
              "Eliminar el repositorio remoto y subir la carpeta local",
              "Renombrar la rama main a old-main"
            ]}
            correctIndex={0}
            explanation="git revert añade un commit inverso limpio sin reescribir la historia compartida con el resto del equipo."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-14" accentColor="orange" objective="Automatizas controles básicos en cada PR mediante GitHub Actions." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Estrategia Colaborativa</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 escenarios de terminal listos para el día a día.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="flujos-equipo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 15. Flujos en equipo (GitHub Flow vs Trunk-Based) y buenas prácticas
          </h2>
          <p>
            <strong>Introducción:</strong> Para la mayoría de equipos web y SaaS actuales, <strong>GitHub Flow</strong> (una única rama principal siempre estable más ramas efímeras cortas por Pull Request) resulta muchísimo más ágil y menos propenso a conflictos que viejos esquemas pesados con cinco ramas eternas.
          </p>
          <CodeBlock
            code={`# Ciclo completo sano de equipo en GitHub Flow:
# 1. git switch main && git pull
# 2. git switch -c feat/nombre-claro
# 3. Commits atómicos + tests locales pasando
# 4. git push -u origin feat/nombre-claro -> PR pequeño -> CI verde -> Merge + borrar rama`}
            language="bash"
            title="github_flow_resumen.sh"
          />
          <MistakeCard
            title="Mantener ramas abiertas durante 3 meses alejadas de main"
            language="text"
            wrongCode={`Rama feat/rediseño-total con 400 commits sin integrar nunca en main`}
            errorText="Integrar luego genera cientos de conflictos y riesgo enorme de fallos."
            fixedCode={`// Integra partes pequeñas cada 1-2 días detrás de feature flags si la función aún no sale`}
            explanation="Ramas cortas significan conflictos pequeños y revisiones ágiles."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={["Nombra 2 reglas recomendadas dentro de Branch Protection para la rama main en GitHub."]}
            solutionCode={`// 1) Require a pull request before merging (at least 1 approval).
// 2) Require status checks to pass before merging (CI tests/lint en verde).`}
            language="text"
            solutionExplanation="Blindar main impide pushes accidentales directos y garantiza revisión mínima."
          />

          <QuickCheckQuiz
            title="Comprobación Final — Git Colaborativo"
            question="¿Qué ventaja principal ofrece usar GitHub Flow con ramas de vida corta (1-3 días) frente a ramas que duran meses?"
            options={[
              "Reduce drásticamente los conflictos graves al fusionar y facilita revisiones de código rápidas",
              "Elimina la necesidad de tener tests automáticos",
              "Permite guardar archivos .env con contraseñas en main",
              "Evita usar comandos de terminal para siempre"
            ]}
            correctIndex={0}
            explanation="Integrar cambios pequeños frecuentemente evita la temida acumulación de divergencias entre ramas."
          />
          <ChapterCompleteButton guideSlug="git-github-colaborativo" chapterId="git-15" accentColor="orange" objective="Aplicas GitHub Flow con disciplina y seguridad en equipo." />

          {/* SECCIÓN 6 ESCENARIOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-8 border-b-2 border-orange-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 6 Escenarios Prácticos de Terminal Listos para Usar
          </h2>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">1. Limpiar ramas locales huérfanas tras merges en GitHub</h3>
            <CodeBlock
              code={`git fetch --prune
git branch -vv | grep ': gone]' || true
# Borra con cuidado usando git branch -d <nombre-rama>`}
              language="bash"
              title="proyecto_1_limpiar_ramas_locales.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">2. Mover commits hechos por error en main hacia una rama nueva</h3>
            <CodeBlock
              code={`# Hiciste 2 commits en main local por distracción (aún sin push):
git branch feat/mi-cambio
git reset --hard origin/main
git switch feat/mi-cambio`}
              language="bash"
              title="proyecto_2_mover_commits_de_main.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">3. Copiar solo un fix puntual entre ramas con cherry-pick</h3>
            <CodeBlock
              code={`git switch main
git cherry-pick a1b2c3d4
git push origin main`}
              language="bash"
              title="proyecto_3_cherry_pick_hotfix.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">4. Compactar 5 commits 'wip' locales antes de abrir PR</h3>
            <CodeBlock
              code={`# Rebase interactivo de los últimos 5 commits locales antes del primer push:
git rebase -i HEAD~5
# Marca el primero como 'pick' y los 4 siguientes como 'squash' o 'fixup'`}
              language="bash"
              title="proyecto_4_squash_interactivo.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">5. Configurar alias cómodos en ~/.gitconfig</h3>
            <CodeBlock
              code={`git config --global alias.st "status -sb"
git config --global alias.lg "log --oneline --graph --decorate -n 20"
git config --global alias.last "log -1 HEAD --stat"`}
              language="bash"
              title="proyecto_5_alias_productivos.sh"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">6. Protocolo de rescate inmediato tras reset accidental</h3>
            <CodeBlock
              code={`git reflog --date=iso -n 15
# Copia el hash anterior al reset (ej. 9a4f2b1)
git switch -c rescate-codigo 9a4f2b1`}
              language="bash"
              title="proyecto_6_rescate_reflog.sh"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario Técnico de Git y GitHub (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600 shrink-0" /> Preguntas Frecuentes sobre Git y GitHub
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-orange-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://git-scm.com/book/es/v2" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-orange-700 hover:underline font-medium">Pro Git (Libro oficial gratuito en español) — Fundamentos internos y branching <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://docs.github.com/es/pull-requests" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-orange-700 hover:underline font-medium">GitHub Docs — Pull Requests, Protección de Ramas y Actions <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.conventionalcommits.org/es/v1.0.0/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-orange-700 hover:underline font-medium">Conventional Commits v1.0 — Especificación para historial limpio <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Generando passphrases robustas para proteger tus llaves SSH y tokens?</span>
              <Link href="/herramientas/generador-contrasenas" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-orange-600 hover:bg-orange-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Generador de Contraseñas Seguras
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026-12-07" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="git-github-colaborativo" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Conecta tu Código con Automatización e Integración Segura
              </h2>
              <p className="text-orange-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Ya dominas Git y Pull Requests; sigue fortaleciendo tu perfil técnico con seguridad para desarrolladores o automatizando pipelines CI/CD y flujos con n8n.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/seguridad-desarrolladores" className="no-underline bg-white text-orange-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg flex items-center gap-2">
                  Seguridad para Desarrolladores <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/automatizacion-n8n-agentes" className="no-underline bg-orange-700 text-white border border-orange-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-800 transition-all shadow-lg flex items-center gap-2">
                  Automatización n8n y Agentes <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
