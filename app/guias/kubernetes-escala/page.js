import Link from 'next/link';
import Image from 'next/image';
import {
  Ship, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Server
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
  title: "Docker y Kubernetes desde Cero: Guía Completa de Contenedores y Orquestación (2026)",
  description: "Aprende Docker y Kubernetes desde cero en 15 capítulos: contenedores, Dockerfile multi-stage, Compose, Control Plane, kubectl, Pods, Deployments, Services, Ingress, ConfigMaps, probes, HPA y 6 proyectos reales.",
  openGraph: {
    title: "Docker y Kubernetes desde Cero: Guía Completa de Contenedores y Orquestación (2026)",
    description: "Guía práctica en 4 niveles para empaquetar aplicaciones con Docker y orquestarlas con Kubernetes paso a paso.",
    url: "https://aldiadetodo.com/guias/kubernetes-escala",
    type: "article",
    images: [{ url: '/images/guias/kubernetes.png' }]
  },
  alternates: { canonical: '/guias/kubernetes-escala' },
};

const chapters = [
  { id: "01", label: "¿Qué son contenedores y por qué Docker + Kubernetes?", href: "#que-es-contenedores" },
  { id: "02", label: "Instalación de Docker y comandos esenciales (run, ps, logs)", href: "#instalar-docker" },
  { id: "03", label: "Tu primer Dockerfile y builds multi-stage ligeros", href: "#primer-dockerfile" },
  { id: "04", label: "Volúmenes, redes internas y Docker Compose multi-servicio", href: "#volumenes-redes-compose" },
  { id: "05", label: ".dockerignore, usuario no-root y seguridad de imágenes", href: "#seguridad-imagenes" },
  { id: "06", label: "Arquitectura de Kubernetes: Control Plane, Nodes, API y etcd", href: "#arquitectura-k8s" },
  { id: "07", label: "Clúster local rápido con kind/minikube y dominio de kubectl", href: "#cluster-local-kubectl" },
  { id: "08", label: "Pods, Labels y tu primer manifiesto YAML declarativo", href: "#pods-manifiestos" },
  { id: "09", label: "Deployments, ReplicaSets y actualizaciones sin caída", href: "#deployments-rollouts" },
  { id: "10", label: "Services (ClusterIP, NodePort, LoadBalancer) e Ingress", href: "#services-ingress" },
  { id: "11", label: "Configuración separada: ConfigMaps y Secrets", href: "#configmaps-secrets" },
  { id: "12", label: "Healthchecks: liveness, readiness y límites de CPU/RAM", href: "#probes-recursos" },
  { id: "13", label: "Persistencia en K8s: PersistentVolume y PVC", href: "#persistencia-pvc" },
  { id: "14", label: "Auto-escalado (HPA), namespaces y depurar CrashLoopBackOff", href: "#hpa-troubleshooting" },
  { id: "15", label: "Ecosistema Cloud-Native: Helm, Argo CD y clusters gestionados", href: "#ecosistema-k8s" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Docker desde Cero",
    subtitle: "Empaquetado reproducible, Dockerfile multi-stage y Docker Compose",
    chapters: [
      { id: "k8-01", num: "01", label: "¿Qué son contenedores?", href: "#que-es-contenedores" },
      { id: "k8-02", num: "02", label: "Comandos Docker clave", href: "#instalar-docker" },
      { id: "k8-03", num: "03", label: "Dockerfile multi-stage", href: "#primer-dockerfile" },
      { id: "k8-04", num: "04", label: "Compose y volúmenes", href: "#volumenes-redes-compose" },
      { id: "k8-05", num: "05", label: "Imágenes ligeras y seguras", href: "#seguridad-imagenes" },
    ],
  },
  {
    levelNumber: 2,
    title: "Fundamentos de Kubernetes",
    subtitle: "Arquitectura del clúster, kubectl, Pods, Deployments y Services",
    chapters: [
      { id: "k8-06", num: "06", label: "Arquitectura K8s", href: "#arquitectura-k8s" },
      { id: "k8-07", num: "07", label: "Clúster local y kubectl", href: "#cluster-local-kubectl" },
      { id: "k8-08", num: "08", label: "Pods y YAML declarativo", href: "#pods-manifiestos" },
      { id: "k8-09", num: "09", label: "Deployments y Rollouts", href: "#deployments-rollouts" },
      { id: "k8-10", num: "10", label: "Services e Ingress", href: "#services-ingress" },
    ],
  },
  {
    levelNumber: 3,
    title: "Operación Segura y Resiliente",
    subtitle: "ConfigMaps, Secrets, Probes, PVCs, HPA y diagnóstico de fallos",
    chapters: [
      { id: "k8-11", num: "11", label: "ConfigMaps y Secrets", href: "#configmaps-secrets" },
      { id: "k8-12", num: "12", label: "Probes y límites CPU/RAM", href: "#probes-recursos" },
      { id: "k8-13", num: "13", label: "PersistentVolumeClaims", href: "#persistencia-pvc" },
      { id: "k8-14", num: "14", label: "HPA y CrashLoopBackOff", href: "#hpa-troubleshooting" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema Kubernetes",
    subtitle: "Helm Charts, GitOps y despliegue en nube gestionada",
    chapters: [
      { id: "k8-15", num: "15", label: "Helm, GitOps y Cloud", href: "#ecosistema-k8s" },
    ],
  },
];

const glossaryTerms = [
  { term: "Contenedor", definition: "Proceso aislado con sus propias librerías y sistema de archivos compartido sobre el kernel del host.", example: "docker run -d nginx:alpine" },
  { term: "Imagen OCI", definition: "Plantilla de solo lectura compuesta por capas que contiene el código y dependencias listas para ejecutarse.", example: "FROM node:22-alpine" },
  { term: "Dockerfile", definition: "Receta texto con instrucciones paso a paso (FROM, COPY, RUN, CMD) para construir una imagen Docker.", example: "docker build -t mi-api:1.0 ." },
  { term: "Multi-stage Build", definition: "Técnica de Dockerfile que compila en una imagen grande y copia solo el binario final a otra mínima.", example: "COPY --from=builder /app/dist ./dist" },
  { term: "Docker Compose", definition: "Herramienta para definir y arrancar varios contenedores conectados (API + BD + Redis) desde un YAML.", example: "docker compose up -d" },
  { term: "Volumen Docker", definition: "Almacenamiento gestionado fuera del ciclo de vida efímero del contenedor para conservar datos.", example: "volumes: - pgdata:/var/lib/postgresql/data" },
  { term: "Kubernetes (K8s)", definition: "Orquestador que programa, escala, reinicia y conecta contenedores repartidos entre múltiples servidores.", example: "kubectl get nodes" },
  { term: "Pod", definition: "Unidad mínima desplegable en Kubernetes; envuelve uno o varios contenedores con IP y almacenamiento compartido.", example: "kind: Pod" },
  { term: "Deployment", definition: "Controlador declarativo que asegura N réplicas sanas de un Pod y gestiona actualizaciones progresivas.", example: "replicas: 3" },
  { term: "Service", definition: "Dirección IP estable y balanceador interno para alcanzar Pods dinámicos que nacen y mueren.", example: "type: ClusterIP" },
  { term: "Ingress", definition: "Controlador HTTP/HTTPS que enruta dominios externos hacia los Services internos del clúster.", example: "host: api.midominio.com -> servicio-api:80" },
  { term: "Namespace", definition: "Partición lógica dentro de un clúster para separar entornos (dev, staging, prod) o equipos.", example: "kubectl get pods -n produccion" },
  { term: "ConfigMap", definition: "Objeto para inyectar variables de entorno o archivos de configuración no sensibles en los Pods.", example: "LOG_LEVEL=info" },
  { term: "Secret", definition: "Recurso K8s para guardar credenciales, tokens o certificados separados del código fuente.", example: "secretKeyRef" },
  { term: "Readiness Probe", definition: "Chequeo HTTP/TCP que indica a Kubernetes cuándo el contenedor ya está listo para recibir tráfico.", example: "path: /healthz" },
  { term: "Liveness Probe", definition: "Chequeo periódico que reinicia un contenedor automáticamente si su proceso quedó bloqueado.", example: "failureThreshold: 3" },
  { term: "HPA (Horizontal Pod Autoscaler)", definition: "Recurso que aumenta o reduce el número de réplicas de un Deployment según uso real de CPU o RAM.", example: "minReplicas: 2, maxReplicas: 10" },
  { term: "Helm Chart", definition: "Gestor de paquetes y plantillas parametrizadas para instalar stacks complejos en Kubernetes.", example: "helm upgrade --install mi-app ./chart" },
];

const faqs = [
  {
    q: "¿Docker y Kubernetes son competencia o van juntos?",
    a: "Trabajan juntos en capas distintas. Docker construye la imagen de tu aplicación y te permite probarla en tu laptop; Kubernetes orquesta cientos de esas imágenes repartidas en varios servidores en la nube, reiniciándolas si fallan y escalándolas."
  },
  {
    q: "¿Todo proyecto necesita Kubernetes?",
    a: "Rotundamente no. Si estás lanzando un MVP o una app manejada por 1-3 desarrolladores, Docker Compose en un VPS o un PaaS administrado (Render, Railway, Fly.io, Cloud Run) te dará menos trabajo operativo que mantener Kubernetes."
  },
  {
    q: "¿Cuál es la diferencia práctica entre una imagen y un contenedor?",
    a: "La imagen es la receta congelada en disco (como una clase). El contenedor es una instancia viva corriendo en memoria a partir de esa imagen (como un objeto). Puedes lanzar diez contenedores simultáneos desde la misma imagen."
  },
  {
    q: "¿Por qué desaparecen mis archivos cuando reinicio un contenedor?",
    a: "El sistema de archivos interno de un contenedor es efímero por diseño. Todo dato persistente (bases de datos, subidas de usuarios) debe guardarse en un Volumen Docker o en un PersistentVolumeClaim en Kubernetes."
  },
  {
    q: "¿Qué significa el famoso error CrashLoopBackOff en Kubernetes?",
    a: "Significa que tu contenedor arranca, falla inmediatamente (código de salida != 0) y Kubernetes espera cada vez más segundos antes de volver a intentarlo. Casi siempre se diagnostica en 10 segundos corriendo kubectl logs y kubectl describe pod."
  },
  {
    q: "¿Por qué conviene siempre poner tag específico y nunca :latest en producción?",
    a: "Porque :latest cambia silenciosamente con el tiempo y hace imposible reproducir exactamente qué versión falló o hacer rollback limpio. Usa etiquetas semánticas o el SHA del commit (mi-api:1.4.2)."
  },
  {
    q: "¿Para qué sirven requests y limits en un Deployment?",
    a: "requests garantiza al Pod un mínimo reservado de CPU y memoria para que el scheduler lo ubique en un nodo con espacio; limits fija el tope máximo para evitar que un fallo de fuga de memoria tumbe todo el servidor."
  },
  {
    q: "¿Qué herramienta usar para practicar Kubernetes gratis en mi PC?",
    a: "kind (Kubernetes in Docker) o minikube levantan un clúster funcional en menos de 2 minutos sobre Docker Desktop o Linux sin gastar nada en la nube."
  }
];

export default function GuiaKubernetesCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Docker y Kubernetes desde Cero: Guía Completa de Contenedores y Orquestación (2026)',
    description: 'Curso paso a paso en 15 capítulos sobre Docker, Dockerfile multi-stage, Docker Compose, kubectl, Pods, Deployments, Services, Ingress, Probes, HPA y 6 proyectos prácticos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-24',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/kubernetes-escala',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-indigo-50 to-white py-20 md:py-24 border-b border-indigo-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-indigo-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-indigo-200 rotate-3 border-4 border-white">
              <Ship className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Docker y Kubernetes desde Cero: <span className="text-indigo-600">Contenedores</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Elimina el "en mi máquina sí funciona": aprende Docker y orquestación con Kubernetes en 15 capítulos claros, desde tu primer Dockerfile multi-stage hasta Pods, Deployments, Services, Probes y 6 proyectos prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Server className="w-4 h-4 text-indigo-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-indigo-600" /> YAML + CLI listos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-indigo-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-indigo-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Docker y Kubernetes desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/kubernetes.png" alt="Guía completa de Docker y Kubernetes desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-indigo-500 pl-6 bg-indigo-50/70 py-6 rounded-r-3xl pr-6">
            Un contenedor empaqueta tu aplicación junto con su versión exacta de runtime y librerías; Kubernetes actúa como el director de orquesta que asegura que tus contenedores sigan corriendo sanos aunque caiga un servidor entero.
          </p>

          <GuideProgressIndex guideSlug="kubernetes-escala" levels={levels} accentColor="indigo" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Docker desde Cero</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: contenedores, CLI de Docker, Dockerfile multi-stage y Compose.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-contenedores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 1. ¿Qué son contenedores y por qué Docker + Kubernetes?
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de los contenedores, instalar Node 18 para un proyecto y Node 22 para otro rompía dependencias en el servidor. Las Máquinas Virtuales (VM) resolvieron esto pero copiando un sistema operativo completo por app (gigabytes de RAM). Los contenedores comparten el núcleo (kernel) del host y aíslan procesos en milisegundos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Aspecto</th>
                  <th className="px-4 py-3 font-bold">Máquina Virtual (VM)</th>
                  <th className="px-4 py-3 font-bold">Contenedor Docker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Tamaño típico</td>
                  <td className="px-4 py-3 text-slate-700">Varios GB (incluye SO completo)</td>
                  <td className="px-4 py-3 text-slate-700">15 MB a 250 MB (solo binario y libs)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Tiempo de arranque</td>
                  <td className="px-4 py-3 text-slate-700">30 a 90 segundos</td>
                  <td className="px-4 py-3 text-slate-700">Menos de 1 segundo</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Aislamiento</td>
                  <td className="px-4 py-3 text-slate-700">Hardware virtualizado (hipervisor)</td>
                  <td className="px-4 py-3 text-slate-700">Namespaces y cgroups del kernel Linux</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Verifica que Docker Engine responde correctamente
docker version --format '{{.Server.Version}}'
docker run --rm hello-world`}
            language="bash"
            title="verificar_docker.sh"
            output={`27.x.x
Hello from Docker!`}
          />
          <MistakeCard
            title="Tratar un contenedor como si fuera una VM con servidor SSH dentro"
            language="bash"
            wrongCode={`# Instalar systemd, sshd y actualizar paquetes entrando al contenedor a mano`}
            errorText="Pierde reproducibilidad: al recrear el contenedor desaparecen tus cambios."
            fixedCode={`# Todo cambio debe ir declarado en el Dockerfile y reconstruirse como imagen nueva`}
            explanation="Los contenedores son inmutables: se reemplazan por versiones nuevas, no se parchean a mano."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Explica con tus palabras la diferencia entre imagen Docker y contenedor en ejecución."
            ]}
            solutionCode={`// Imagen = molde inmutable en disco (Dockerfile compilado).
// Contenedor = proceso aislado en ejecución creado a partir de esa imagen.`}
            language="javascript"
            solutionExplanation="Una misma imagen puede lanzar múltiples contenedores independientes."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-01" accentColor="indigo" objective="Comprendes qué aísla un contenedor y en qué se complementan Docker y K8s." />

          {/* CAP 2 */}
          <h2 id="instalar-docker" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Instalación de Docker y comandos esenciales (run, ps, logs)
          </h2>
          <p>
            <strong>Introducción:</strong> Dominar media docena de subcomandos de <code>docker</code> cubre el 90 % de tu flujo diario: arrancar contenedores en segundo plano, mapear puertos, revisar registros y abrir una shell temporal para inspeccionar fallos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Comando</th>
                  <th className="px-4 py-3 font-bold">Qué hace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-mono text-indigo-700">docker run -d -p 8080:80 nginx:alpine</td>
                  <td className="px-4 py-3 text-slate-700">Ejecuta Nginx en background exponiendo puerto 8080 del host</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-indigo-700">docker ps -a</td>
                  <td className="px-4 py-3 text-slate-700">Lista contenedores activos y detenidos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-indigo-700">docker logs -f nombre</td>
                  <td className="px-4 py-3 text-slate-700">Muestra salida estándar en vivo</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-indigo-700">docker exec -it nombre sh</td>
                  <td className="px-4 py-3 text-slate-700">Abre terminal interactiva dentro de un contenedor activo</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Arrancar un servidor web de prueba, revisar sus logs y luego limpiarlo
docker run -d --name web-demo -p 8080:80 nginx:1.27-alpine
docker logs --tail 5 web-demo
docker rm -f web-demo`}
            language="bash"
            title="ciclo_vida_contenedor.sh"
            output={`web-demo
[notice] start worker processes`}
          />
          <MistakeCard
            title="Confundir el orden de puertos en -p HOST:CONTENEDOR"
            language="bash"
            wrongCode={`docker run -d -p 80:8080 mi-nginx # expone el 80 de tu PC hacia el 8080 donde nadie escucha`}
            errorText="El navegador dará conexión rechazada en localhost:8080."
            fixedCode={`docker run -d -p 8080:80 nginx:alpine # izquierda = tu máquina, derecha = puerto interno del contenedor`}
            explanation="Regla mnemotécnica: afuera (Host) : adentro (Contenedor)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Lanza un contenedor temporal Alpine con --rm que imprima la versión de Linux (uname -a) y se autoborre al salir."
            ]}
            solutionCode={`docker run --rm alpine:3.20 uname -a`}
            language="bash"
            solutionExplanation="--rm elimina el contenedor automáticamente apenas termina el comando."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-02" accentColor="indigo" objective="Manejas el ciclo de vida básico de contenedores Docker desde terminal." />

          {/* CAP 3 */}
          <h2 id="primer-dockerfile" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Tu primer Dockerfile y builds multi-stage ligeros
          </h2>
          <p>
            <strong>Introducción:</strong> Un <code>Dockerfile</code> ordena sus pasos del que menos cambia al que más cambia para aprovechar la caché de capas. Con <strong>multi-stage builds</strong> compilas usando herramientas pesadas y copias solo el resultado final a una imagen mínima.
          </p>
          <CodeBlock
            code={`# Etapa 1: compilación
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Etapa 2: runtime limpio sin herramientas de build ni devDependencies
FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.js"]`}
            language="dockerfile"
            title="Dockerfile"
          />
          <CodeBlock
            code={`# Construir y etiquetar imagen con versión explícita
docker build -t mi-api:1.0.0 .
docker images mi-api`}
            language="bash"
            title="build_imagen.sh"
            output={`REPOSITORY   TAG     SIZE
mi-api       1.0.0   138MB`}
          />
          <MistakeCard
            title="Copiar todo el proyecto con COPY . . antes de instalar dependencias"
            language="dockerfile"
            wrongCode={`COPY . .
RUN npm ci`}
            errorText="Cambiar una sola línea de código invalida la caché y reinstala todo npm en cada build."
            fixedCode={`COPY package*.json ./
RUN npm ci
COPY . .`}
            explanation="Copiar primero package.json reutiliza la capa pesada de node_modules mientras no cambien tus dependencias."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Escribe un Dockerfile de 4 líneas para servir una carpeta local ./public usando nginx:1.27-alpine."
            ]}
            solutionCode={`FROM nginx:1.27-alpine
COPY ./public /usr/share/nginx/html
EXPOSE 80`}
            language="dockerfile"
            solutionExplanation="nginx:alpine ya incluye su CMD por defecto, solo copias tus archivos estáticos."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-03" accentColor="indigo" objective="Creas Dockerfiles multi-stage con caché eficiente y tamaño reducido." />

          {/* CAP 4 */}
          <h2 id="volumenes-redes-compose" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Server className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Volúmenes, redes internas y Docker Compose multi-servicio
          </h2>
          <p>
            <strong>Introducción:</strong> Ninguna app real corre sola: suele hablar con PostgreSQL o Redis. <strong>Docker Compose</strong> levanta todo el entorno completo con un comando creando una red privada donde los contenedores se encuentran por nombre de servicio.
          </p>
          <CodeBlock
            code={`services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: "postgres://app:secret@db:5432/tienda"
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: tienda
    volumes:
      - pg_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d tienda"]
      interval: 5s
      retries: 5

volumes:
  pg_data:`}
            language="yaml"
            title="compose.yaml"
          />
          <CodeBlock
            code={`# Levantar stack completo en segundo plano y revisar estado de servicios
docker compose up -d
docker compose ps`}
            language="bash"
            title="comandos_compose.sh"
            output={`NAME        STATUS
app-api-1   Up (healthy)
app-db-1    Up (healthy)`}
          />
          <MistakeCard
            title="Conectarse desde el contenedor API usando localhost hacia la base de datos"
            language="yaml"
            wrongCode={`DATABASE_URL: "postgres://app:secret@localhost:5432/tienda"`}
            errorText="Dentro del contenedor API, localhost apunta a sí mismo, no al contenedor Postgres."
            fixedCode={`DATABASE_URL: "postgres://app:secret@db:5432/tienda" # usa el nombre del servicio`}
            explanation="El DNS interno de Docker Compose resuelve automáticamente 'db' a la IP privada del contenedor Postgres."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Agrega un servicio 'cache' usando la imagen redis:7-alpine al compose.yaml y di con qué hostname se conecta 'api' a él."
            ]}
            solutionCode={`cache:
  image: redis:7-alpine
# URL desde api: redis://cache:6379`}
            language="yaml"
            solutionExplanation="El nombre del bloque YAML ('cache') se convierte en hostname automático en la red de Compose."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-04" accentColor="indigo" objective="Orquestas stacks completos locales con Compose, healthchecks y volúmenes." />

          {/* CAP 5 */}
          <h2 id="seguridad-imagenes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 5. .dockerignore, usuario no-root y seguridad de imágenes
          </h2>
          <p>
            <strong>Introducción:</strong> Sin archivo <code>.dockerignore</code>, <code>COPY . .</code> mete dentro de la imagen tu carpeta <code>.git</code>, <code>node_modules</code> y hasta archivos <code>.env</code> con secretos. Además, correr procesos como <code>root</code> dentro del contenedor aumenta riesgos si hay vulnerabilidades.
          </p>
          <CodeBlock
            code={`# .dockerignore
.git
node_modules
dist
.env
.env.*
*.log`}
            language="bash"
            title=".dockerignore"
          />
          <CodeBlock
            code={`# Ejecutar el proceso final con usuario sin privilegios en lugar de root
FROM node:22-alpine
WORKDIR /app
COPY --chown=node:node --from=builder /app/dist ./dist
USER node
CMD ["node", "dist/server.js"]`}
            language="dockerfile"
            title="dockerfile_no_root.dockerfile"
          />
          <MistakeCard
            title="Dejar ENV API_KEY=... o COPY .env dentro del Dockerfile"
            language="dockerfile"
            wrongCode={`ENV STRIPE_SECRET=sk_live_123456`}
            errorText="Cualquiera con acceso a la imagen puede leer los secretos con docker history."
            fixedCode={`# Inyecta secretos solo en tiempo de ejecución con docker run --env-file o K8s Secrets`}
            explanation="Las imágenes son artefactos compartibles; nunca hornees credenciales dentro de sus capas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Crea un .dockerignore mínimo para un proyecto Python que excluya __pycache__, .venv, .git y archivos .env."
            ]}
            solutionCode={`.git
.venv
__pycache__
.env`}
            language="bash"
            solutionExplanation="Reduce drásticamente el contexto enviado al daemon y previene fugas de secretos locales."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Docker"
            question="¿Por qué debes copiar package.json y ejecutar npm ci ANTES de hacer COPY . . en un Dockerfile?"
            options={[
              "Para aprovechar la caché de capas y no reinstalar todas las dependencias al cambiar código fuente",
              "Porque npm ci borra la carpeta .git automáticamente",
              "Para abrir puertos externos sin usar EXPOSE",
              "Porque Kubernetes rechaza imágenes con un solo COPY"
            ]}
            correctIndex={0}
            explanation="Exacto: Docker invalida la caché desde la primera capa que cambia. Aislar manifiestos de dependencias acelera tus builds de minutos a segundos."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-05" accentColor="indigo" objective="Construyes imágenes Docker seguras sin root, sin basura y sin secretos filtrados." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de Kubernetes</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: Control Plane, kubectl, Pods, Deployments, Services e Ingress.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="arquitectura-k8s" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 6. Arquitectura de Kubernetes: Control Plane, Nodes, API y etcd
          </h2>
          <p>
            <strong>Introducción:</strong> Un clúster Kubernetes tiene dos zonas claras: el <strong>Control Plane</strong> (el cerebro que toma decisiones y guarda el estado deseado en <strong>etcd</strong>) y los <strong>Worker Nodes</strong> (las máquinas donde realmente corren tus contenedores supervisados por <strong>kubelet</strong>).
          </p>
          <CodeBlock
            code={`# Inspeccionar el estado de los nodos y componentes del sistema
kubectl get nodes -o wide
kubectl get pods -n kube-system`}
            language="bash"
            title="inspeccion_cluster.sh"
            output={`NAME                 STATUS   ROLES           AGE   VERSION
kind-control-plane   Ready    control-plane   5m    v1.31.0`}
          />
          <CodeBlock
            code={`# Ver qué APIs y recursos cortos soporta tu clúster (po, deploy, svc, ing)
kubectl api-resources --namespaced=true | head -n 6`}
            language="bash"
            title="kubectl_api_resources.sh"
          />
          <MistakeCard
            title="Confundir lo que pediste en YAML (estado deseado) con lo que corre ahora (estado actual)"
            language="bash"
            wrongCode={`# Aplicar un YAML y asumir que ya está funcionando sin comprobar READY 1/1`}
            errorText="Si una imagen no existe o falta memoria, el Deployment existe pero los Pods siguen pendientes."
            fixedCode={`kubectl get pods && kubectl describe pod <nombre-pod>`}
            explanation="Kubernetes trabaja por bucle de reconciliación: intenta llevar el estado real hacia tu YAML y reporta eventos cuando algo lo impide."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Identifica qué componente del Control Plane responde directamente cuando ejecutas kubectl apply."
            ]}
            solutionCode={`// kube-apiserver: valida tu YAML, lo persiste en etcd y coordina al resto de controladores.`}
            language="javascript"
            solutionExplanation="Toda comunicación con Kubernetes pasa por kube-apiserver."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-06" accentColor="indigo" objective="Identificas cada pieza del Control Plane y de los Worker Nodes." />

          {/* CAP 7 */}
          <h2 id="cluster-local-kubectl" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Clúster local rápido con kind/minikube y dominio de kubectl
          </h2>
          <p>
            <strong>Introducción:</strong> No necesitas pagar servidores cloud para dominar Kubernetes. Con <strong>kind</strong> creas un clúster en Docker en un minuto, y con 4 verbos de <code>kubectl</code> (<code>apply</code>, <code>get</code>, <code>describe</code>, <code>logs</code>) controlas todo.
          </p>
          <CodeBlock
            code={`# Crear un clúster local con kind y verificar contexto activo
kind create cluster --name curso-k8s
kubectl cluster-info
kubectl config current-context`}
            language="bash"
            title="crear_cluster_local.sh"
            output={`Kubernetes control plane is running at https://127.0.0.1:xxxxx
kind-curso-k8s`}
          />
          <CodeBlock
            code={`# Los 4 comandos diarios de diagnóstico con kubectl
kubectl get all -n default
kubectl describe pod mi-pod
kubectl logs -f mi-pod
kubectl delete -f manifiesto.yaml`}
            language="bash"
            title="kubectl_esencial.sh"
          />
          <MistakeCard
            title="Ejecutar kubectl apply mirando hacia el contexto de producción por accidente"
            language="bash"
            wrongCode={`kubectl apply -f test-caos.yaml # sin verificar dónde estás conectado`}
            errorText="Podrías borrar o sobrescribir cargas reales en otro clúster."
            fixedCode={`kubectl config current-context && kubectl apply -f manifiesto.yaml -n dev`}
            explanation="Comprueba siempre tu contexto activo y usa explícitamente -n <namespace>."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "¿Qué bandera añades a cualquier comando kubectl get para ver más detalles en formato YAML o JSON?"
            ]}
            solutionCode={`kubectl get pods -o yaml`}
            language="bash"
            solutionExplanation="-o yaml revela la especificación exacta y condiciones de estado internas del objeto."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-07" accentColor="indigo" objective="Operas un clúster local con kind y dominas los comandos base de kubectl." />

          {/* CAP 8 */}
          <h2 id="pods-manifiestos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Pods, Labels y tu primer manifiesto YAML declarativo
          </h2>
          <p>
            <strong>Introducción:</strong> En Kubernetes no lanzas contenedores sueltos sino <strong>Pods</strong>. Todo objeto YAML comparte cuatro campos raíz: <code>apiVersion</code>, <code>kind</code>, <code>metadata</code> (donde viven nombre y etiquetas <code>labels</code>) y <code>spec</code>.
          </p>
          <CodeBlock
            code={`apiVersion: v1
kind: Pod
metadata:
  name: web-hola
  labels:
    app: web
    entorno: dev
spec:
  containers:
    - name: nginx
      image: nginx:1.27-alpine
      ports:
        - containerPort: 80`}
            language="yaml"
            title="pod_basico.yaml"
          />
          <CodeBlock
            code={`kubectl apply -f pod_basico.yaml
kubectl port-forward pod/web-hola 8081:80`}
            language="bash"
            title="probar_pod.sh"
            output={`pod/web-hola created
Forwarding from 127.0.0.1:8081 -> 80`}
          />
          <MistakeCard
            title="Desplegar Pods sueltos directamente en producción sin un Deployment"
            language="yaml"
            wrongCode={`kind: Pod # Si muere el nodo o borras el Pod, nadie lo vuelve a crear`}
            errorText="Un Pod aislado carece de auto-reparación y escalado."
            fixedCode={`kind: Deployment # Administra automáticamente tus Pods y reemplaza los que caigan`}
            explanation="En práctica real siempre envuelves tus Pods dentro de un Deployment o StatefulSet."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Filtra en terminal todos los Pods que tengan la etiqueta app=web usando -l."
            ]}
            solutionCode={`kubectl get pods -l app=web`}
            language="bash"
            solutionExplanation="Los Selectors y Labels son el pegamento universal en Kubernetes para conectar objetos."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-08" accentColor="indigo" objective="Escribes manifiestos YAML válidos y organizas recursos usando Labels." />

          {/* CAP 9 */}
          <h2 id="deployments-rollouts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Deployments, ReplicaSets y actualizaciones sin caída
          </h2>
          <p>
            <strong>Introducción:</strong> Un <strong>Deployment</strong> crea un ReplicaSet para mantener exactamente N copias corriendo. Cuando publicas la versión <code>1.1.0</code>, Kubernetes hace un <strong>Rolling Update</strong>: levanta Pods nuevos, comprueba que respondan y solo entonces apaga los viejos.
          </p>
          <CodeBlock
            code={`apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-pedidos
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-pedidos
  template:
    metadata:
      labels:
        app: api-pedidos
    spec:
      containers:
        - name: api
          image: ghcr.io/ejemplo/api-pedidos:1.0.0
          ports:
            - containerPort: 3000`}
            language="yaml"
            title="deployment_api.yaml"
          />
          <CodeBlock
            code={`# Ver estado del despliegue o revertir instantáneamente si la v2 falla
kubectl rollout status deployment/api-pedidos
kubectl rollout undo deployment/api-pedidos`}
            language="bash"
            title="rollout_y_rollback.sh"
            output={`deployment "api-pedidos" successfully rolled out`}
          />
          <MistakeCard
            title="Descoordinar matchLabels del Deployment con labels dentro de template.metadata"
            language="yaml"
            wrongCode={`selector:
  matchLabels: { app: api }
template:
  metadata:
    labels: { app: backend } # ¡No coincide!`}
            errorText="kubectl rechaza el manifiesto inmediatamente por selector inválido."
            fixedCode={`# matchLabels y template.metadata.labels deben compartir al menos las etiquetas del selector`}
            explanation="El ReplicaSet solo adopta Pods cuyas etiquetas coincidan exactamente con matchLabels."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "¿Qué comando imperativo rápido cambia de 3 a 5 réplicas tu deployment/api-pedidos para una prueba?"
            ]}
            solutionCode={`kubectl scale deployment/api-pedidos --replicas=5`}
            language="bash"
            solutionExplanation="Aunque en GitOps conviene actualizar el YAML, kubectl scale es útil para emergencias."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-09" accentColor="indigo" objective="Despliegas con múltiples réplicas, rolling updates y rollbacks limpios." />

          {/* CAP 10 */}
          <h2 id="services-ingress" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Services (ClusterIP, NodePort, LoadBalancer) e Ingress
          </h2>
          <p>
            <strong>Introducción:</strong> Cada Pod recibe una IP efímera que cambia al reiniciarse. Un <strong>Service</strong> entrega un nombre DNS interno fijo y reparte peticiones entre todos los Pods sanos; un <strong>Ingress</strong> conecta tu dominio HTTPS desde internet.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Tipo de Service</th>
                  <th className="px-4 py-3 font-bold">Alcance</th>
                  <th className="px-4 py-3 font-bold">Cuándo usarlo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">ClusterIP (defecto)</td>
                  <td className="px-4 py-3 text-slate-700">Solo dentro del clúster</td>
                  <td className="px-4 py-3 text-slate-600">Bases de datos, microservicios internos, APIs tras Ingress</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">NodePort</td>
                  <td className="px-4 py-3 text-slate-700">Puerto fijo en cada nodo (30000-32767)</td>
                  <td className="px-4 py-3 text-slate-600">Pruebas locales y demos rápidas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">LoadBalancer</td>
                  <td className="px-4 py-3 text-slate-700">IP pública externa de nube</td>
                  <td className="px-4 py-3 text-slate-600">Controladores Ingress o TCP directo</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`apiVersion: v1
kind: Service
metadata:
  name: api-pedidos-svc
spec:
  type: ClusterIP
  selector:
    app: api-pedidos
  ports:
    - port: 80
      targetPort: 3000`}
            language="yaml"
            title="service_clusterip.yaml"
          />
          <MistakeCard
            title="Exponer una base de datos como NodePort o LoadBalancer hacia internet"
            language="yaml"
            wrongCode={`type: LoadBalancer # en el Service de PostgreSQL o Redis`}
            errorText="Abre tu base de datos directamente al tráfico público."
            fixedCode={`type: ClusterIP # accesible solo dentro del clúster vía postgres-svc:5432`}
            explanation="Usa ClusterIP por defecto y publica solo tu gateway/Ingress al exterior."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Si el Service 'pagos-svc' vive en el namespace 'finanzas', ¿qué nombre DNS interno completo usa otro namespace para llamarlo?"
            ]}
            solutionCode={`// http://pagos-svc.finanzas.svc.cluster.local`}
            language="javascript"
            solutionExplanation="Dentro del mismo namespace basta http://pagos-svc; entre namespaces se incluye .<namespace>.svc.cluster.local."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Objetos de Kubernetes"
            question="¿Qué recurso proporciona una dirección estable y balancea tráfico entre las réplicas activas de un Deployment sin exponerlas automáticamente a internet?"
            options={[
              "Un Service de tipo ClusterIP",
              "Un Pod sin labels",
              "Un Dockerfile multi-stage",
              "kubectl logs"
            ]}
            correctIndex={0}
            explanation="Correcto: ClusterIP da DNS interno estable dentro del clúster hacia los Pods cuyo selector coincida."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-10" accentColor="indigo" objective="Expones servicios internos y externos de forma segura con Services e Ingress." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Operación Segura y Resiliente</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: ConfigMaps, Secrets, Probes, PVCs, HPA y debugging real.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="configmaps-secrets" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 11. Configuración separada: ConfigMaps y Secrets
          </h2>
          <p>
            <strong>Introducción:</strong> La misma imagen Docker debe poder correr en staging y producción cambiando solo variables de entorno o certificados. Para opciones públicas usas <strong>ConfigMap</strong>; para claves o tokens usas <strong>Secret</strong>.
          </p>
          <CodeBlock
            code={`apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
data:
  LOG_LEVEL: "info"
  PORT: "3000"`}
            language="yaml"
            title="configmap.yaml"
          />
          <CodeBlock
            code={`# Crear Secret rápido desde terminal e inyectarlo en el container del Deployment
kubectl create secret generic db-creds --from-literal=PASSWORD='clave_temporal'

# Fragmento dentro de spec.containers[0]:
envFrom:
  - configMapRef:
      name: api-config
env:
  - name: DB_PASSWORD
    valueFrom:
      secretKeyRef:
        name: db-creds
        key: PASSWORD`}
            language="yaml"
            title="inyectar_config_y_secret.yaml"
          />
          <MistakeCard
            title="Subir archivos Secret con datos reales en Base64 a Git creyendo que están cifrados"
            language="yaml"
            wrongCode={`# Subir a GitHub: data: { API_KEY: c2tfbGl2ZV8xMjM= } # ¡Base64 NO es cifrado!`}
            errorText="Cualquiera lo decodifica en un segundo con base64 -d."
            fixedCode={`# Usa SealedSecrets, External Secrets Operator (AWS/GCP/Vault) o créalos fuera de Git`}
            explanation="Base64 es solo codificación textual; los secretos reales nunca se suben en texto plano ni Base64 al repositorio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si editas un ConfigMap que ya fue inyectado como variable de entorno (envFrom), ¿se actualiza solo el Pod corriendo?"
            ]}
            solutionCode={`// No: las variables env se leen solo al arrancar el proceso; debes reiniciar el rollout:
kubectl rollout restart deployment/api-pedidos`}
            language="bash"
            solutionExplanation="Los procesos leen sus variables de entorno únicamente al iniciar."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-11" accentColor="indigo" objective="Desacoplas configuración y credenciales de tus imágenes Docker." />

          {/* CAP 12 */}
          <h2 id="probes-recursos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Healthchecks: liveness, readiness y límites de CPU/RAM
          </h2>
          <p>
            <strong>Introducción:</strong> Que un proceso arranque no significa que ya acepte peticiones (quizá tarda 8 segundos en conectar a la base). <code>readinessProbe</code> evita enviarle usuarios antes de tiempo; <code>livenessProbe</code> reinicia el contenedor si se congela; y <code>resources</code> evita que una fuga de RAM tire el servidor entero.
          </p>
          <CodeBlock
            code={`readinessProbe:
  httpGet:
    path: /health/ready
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 5
livenessProbe:
  httpGet:
    path: /health/live
    port: 3000
  initialDelaySeconds: 15
  periodSeconds: 10
resources:
  requests:
    cpu: "100m"
    memory: "128Mi"
  limits:
    cpu: "500m"
    memory: "512Mi"`}
            language="yaml"
            title="probes_y_limites.yaml"
          />
          <CodeBlock
            code={`# startupProbe para apps Java/Python que tardan en calentar al arrancar
startupProbe:
  httpGet:
    path: /health/live
    port: 3000
  failureThreshold: 12
  periodSeconds: 5`}
            language="yaml"
            title="startup_probe.yaml"
          />
          <MistakeCard
            title="Poner comprobación de base de datos pesada dentro de livenessProbe"
            language="yaml"
            wrongCode={`# livenessProbe -> falla si Postgres tarda 4 segundos -> K8s reinicia todos tus Pods a la vez`}
            errorText="Convierte una pausa breve de red en caída masiva por tormenta de reinicios."
            fixedCode={`# livenessProbe solo revisa si el proceso HTTP responde (/live); readinessProbe verifica dependencias (/ready)`}
            explanation="Cuando falla readiness el Pod solo deja de recibir tráfico temporalmente hasta recuperarse."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Qué unidad representa cpu: '250m' en Kubernetes?"
            ]}
            solutionCode={`// 250 milicores = un cuarto (0.25) de 1 vCPU.`}
            language="javascript"
            solutionExplanation="1000m equivalen a 1 núcleo virtual completo."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-12" accentColor="indigo" objective="Configuras probes seguras y presupuestos de CPU/memoria por contenedor." />

          {/* CAP 13 */}
          <h2 id="persistencia-pvc" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Server className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Persistencia en K8s: PersistentVolume y PVC
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un Pod muere o migra a otro nodo, su disco temporal desaparece. Un <strong>PersistentVolumeClaim (PVC)</strong> solicita almacenamiento en red (disco cloud) que sobrevive aunque el Pod se recree diez veces.
          </p>
          <CodeBlock
            code={`apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: datos-postgres-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 10Gi`}
            language="yaml"
            title="pvc_persistente.yaml"
          />
          <CodeBlock
            code={`# Montaje dentro del Pod
volumeMounts:
  - name: almacenamiento
    mountPath: /var/lib/postgresql/data
volumes:
  - name: almacenamiento
    persistentVolumeClaim:
      claimName: datos-postgres-pvc`}
            language="yaml"
            title="montar_pvc_pod.yaml"
          />
          <MistakeCard
            title="Usar emptyDir para almacenar archivos que no puedes permitirte perder"
            language="yaml"
            wrongCode={`volumes:
  - name: uploads
    emptyDir: {}`}
            errorText="emptyDir se elimina definitivamente cuando el Pod se borra o reprograma."
            fixedCode={`# Usa PersistentVolumeClaim o almacenamiento de objetos externo como S3/R2 para archivos subidos`}
            explanation="Si puedes guardar archivos de usuario fuera del clúster (S3/R2) y bases críticas en servicio gestionado, tus Pods siguen siendo 100 % stateless."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "¿Qué significa el modo de acceso ReadWriteOnce (RWO) en un PVC?"
            ]}
            solutionCode={`// El disco puede montarse en lectura/escritura por un único nodo a la vez.`}
            language="javascript"
            solutionExplanation="Para discos compartidos simultáneos entre varios nodos necesitarías ReadWriteMany (RWX) tipo NFS/EFS."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Resiliencia y Configuración"
            question="Si tu API depende de PostgreSQL y la base tarda 3 segundos en responder, ¿qué probe debe marcar fallo para sacar al Pod del balanceador SIN matarlo?"
            options={[
              "readinessProbe",
              "livenessProbe",
              "OOMKilled",
              "HPA"
            ]}
            correctIndex={0}
            explanation="Correcto: readinessProbe retira al Pod del Service temporalmente sin reiniciarlo en bucle."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-13" accentColor="indigo" objective="Diferencias discos efímeros de PersistentVolumeClaims duraderos." />

          {/* CAP 14 */}
          <h2 id="hpa-troubleshooting" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Auto-escalado (HPA), namespaces y depurar CrashLoopBackOff
          </h2>
          <p>
            <strong>Introducción:</strong> Con <strong>HorizontalPodAutoscaler (HPA)</strong> Kubernetes añade réplicas automáticamente cuando sube el uso de CPU. Y cuando algo sale mal, tres comandos bastan para resolver el 95 % de fallos: <code>get pods</code>, <code>describe pod</code> y <code>logs --previous</code>.
          </p>
          <CodeBlock
            code={`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-pedidos-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-pedidos
  minReplicas: 2
  maxReplicas: 8
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70`}
            language="yaml"
            title="hpa_autoescalado.yaml"
          />
          <CodeBlock
            code={`# Kit de primeros auxilios ante un Pod caído o atascado
kubectl get events --sort-by='.lastTimestamp'
kubectl logs api-pedidos-7f9d --previous
kubectl describe pod api-pedidos-7f9d`}
            language="bash"
            title="depurar_crashloop.sh"
          />
          <MistakeCard
            title="Crear un HPA sin definir resources.requests.cpu en el Deployment"
            language="yaml"
            wrongCode={`# HPA target 70% CPU pero el Deployment no tiene requests.cpu`}
            errorText="HPA no puede calcular porcentaje de uso sin denominador y muestra <unknown>."
            fixedCode={`# Define siempre requests.cpu y verifica que Metrics Server esté instalado`}
            explanation="Sin request base, el cálculo de porcentaje en HPA es indefinido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "¿Por qué se añade --previous al leer logs de un Pod en CrashLoopBackOff?"
            ]}
            solutionCode={`kubectl logs <pod> --previous // muestra exactamente la traza de error del intento que acaba de morir.`}
            language="bash"
            solutionExplanation="Sin --previous muchas veces ves el contenedor recién reiniciado o vacío."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-14" accentColor="indigo" objective="Escalas Pods automáticamente y diagnosticas caídas con logs y events." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema Kubernetes</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: Helm, GitOps y plataformas gestionadas.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-k8s" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-indigo-600 shrink-0" /> 15. Ecosistema Cloud-Native: Helm, Argo CD y clusters gestionados
          </h2>
          <p>
            <strong>Introducción:</strong> En producción rara vez duplicas diez YAML idénticos entre staging y producción: usas <strong>Helm</strong> o <strong>Kustomize</strong> para parametrizar entornos, <strong>Argo CD</strong> (GitOps) para sincronizar cambios desde Git y clústeres gestionados (EKS, GKE, AKS) donde el proveedor cuida el Control Plane.
          </p>
          <CodeBlock
            code={`# Instalar una aplicación empaquetada con Helm sobreescribiendo valores por entorno
helm upgrade --install mi-api ./charts/api \\
  --namespace prod --create-namespace \\
  -f values-prod.yaml`}
            language="bash"
            title="despliegue_helm.sh"
            output={`Release "mi-api" has been upgraded. Happy Helming!`}
          />
          <MistakeCard
            title="Ejecutar cambios manuales con kubectl edit directo en producción teniendo GitOps"
            language="bash"
            wrongCode={`kubectl edit deployment api-pedidos -n prod`}
            errorText="Al próximo despliegue o sincronización de Argo CD el cambio manual se pierde."
            fixedCode={`# Todo cambio pasa por Pull Request en Git -> CI construye -> Argo CD sincroniza`}
            explanation="Tu repositorio Git debe ser siempre la única fuente de verdad del clúster."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Escoge uno de los 6 proyectos prácticos siguientes y replica sus YAML o Dockerfiles en tu máquina."
            ]}
            solutionCode={`// Empieza por el Proyecto 1 (Dockerfile multi-stage) y pasa al Proyecto 4 (Deployment + Service).`}
            language="bash"
            solutionExplanation="Probar tus propios manifiestos en kind convierte los conceptos en memoria muscular."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Por qué falla un HorizontalPodAutoscaler mostrando CPU <unknown> aunque el servidor esté funcionando?"
            options={[
              "Falta definir resources.requests.cpu en el Deployment o falta Metrics Server",
              "Porque el contenedor usa node:22-alpine",
              "Porque el Service es ClusterIP",
              "Porque falta un Dockerfile multi-stage"
            ]}
            correctIndex={0}
            explanation="Correcto: HPA calcula el porcentaje respecto al cpu request del contenedor y necesita métricas activas."
          />
          <ChapterCompleteButton guideSlug="kubernetes-escala" chapterId="k8-15" accentColor="indigo" objective="Conoces Helm, GitOps y el camino seguro hacia producción en K8s." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Proyectos Prácticos de Docker y Kubernetes
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Dockerfile multi-stage optimizado para API Node/Go</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`FROM golang:1.23-alpine AS build
WORKDIR /src
COPY go.* ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /out/app ./cmd/server

FROM alpine:3.20
RUN adduser -D appuser
USER appuser
COPY --from=build /out/app /app
EXPOSE 8080
CMD ["/app"]`}
              language="dockerfile"
              title="proyecto_1_multistage.dockerfile"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Stack local completo Web + Postgres + Redis en Compose</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`services:
  web:
    build: .
    ports: ["8080:8080"]
    depends_on: [postgres, redis]
  postgres:
    image: postgres:16-alpine
    environment: { POSTGRES_PASSWORD: dev }
  redis:
    image: redis:7-alpine`}
              language="yaml"
              title="proyecto_2_compose_stack.yaml"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Manifiesto Pod + ConfigMap para microservicio rápido</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`apiVersion: v1
kind: Pod
metadata:
  name: saludo-api
spec:
  containers:
    - name: app
      image: hashicorp/http-echo:1.0
      args: ["-text=Hola desde Kubernetes"]
      ports: [{ containerPort: 5678 }]`}
              language="yaml"
              title="proyecto_3_pod_echo.yaml"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Deployment con 3 réplicas + Service ClusterIP</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`apiVersion: apps/v1
kind: Deployment
metadata: { name: frontend-web }
spec:
  replicas: 3
  selector: { matchLabels: { app: frontend-web } }
  template:
    metadata: { labels: { app: frontend-web } }
    spec:
      containers:
        - name: web
          image: nginx:1.27-alpine
          ports: [{ containerPort: 80 }]`}
              language="yaml"
              title="proyecto_4_deployment_web.yaml"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Ingress HTTP con enrutamiento por dominio y ruta</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`apiVersion: networking.k8s.io/v1
kind: Ingress
metadata: { name: tienda-ingress }
spec:
  rules:
    - host: tienda.local
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service: { name: api-pedidos-svc, port: { number: 80 } }`}
              language="yaml"
              title="proyecto_5_ingress.yaml"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Deployment endurecido con Probes, usuario no-root y límites</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`securityContext:
  runAsNonRoot: true
  runAsUser: 1000
  allowPrivilegeEscalation: false
resources:
  requests: { cpu: "100m", memory: "128Mi" }
  limits: { cpu: "400m", memory: "256Mi" }`}
              language="yaml"
              title="proyecto_6_security_context.yaml"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario Técnico de Docker y Kubernetes (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> Preguntas Frecuentes sobre Docker y K8s
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-indigo-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://docs.docker.com/get-started/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Docker Docs — Guía oficial de inicio y Compose <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://kubernetes.io/docs/home/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Kubernetes Documentation — Tutoriales y Referencia API <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://kind.sigs.k8s.io/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">kind (Kubernetes in Docker) — Clúster local en segundos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Inspeccionando salidas JSON de kubectl o APIs de tus contenedores?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="kubernetes-escala" />

          <div className="bg-indigo-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Automatiza Tus Despliegues con DevSecOps
              </h2>
              <p className="text-indigo-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Aprende a construir imágenes Docker automáticamente en GitHub Actions, escanearlas con Trivy y desplegarlas de forma segura.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/devsecops-pipeline" className="no-underline bg-white text-indigo-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-lg flex items-center gap-2">
                  DevOps y DevSecOps <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/go-microservicios" className="no-underline bg-indigo-700 text-white border border-indigo-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-800 transition-all shadow-lg flex items-center gap-2">
                  Go desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
