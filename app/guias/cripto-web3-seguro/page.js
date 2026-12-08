import Link from 'next/link';
import Image from 'next/image';
import {
  Bitcoin, ChevronLeft, BookOpen, Lock, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Key, AlertTriangle, Code, Cpu
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import CodeBlock from '@/components/guias/CodeBlock';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import FinanceCalculatorCard from '@/components/guias/FinanceCalculatorCard';
import FormulaCard from '@/components/guias/FormulaCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Cripto y Web3 Seguro desde Cero: Custodia, Smart Contracts y Prevención de Fraudes (2026)",
  description: "Guía técnica y de seguridad Web3 en 15 capítulos: blockchain sin mitos, claves BIP-39, PoW vs PoS, Bitcoin/EVM, autocustodia con Hardware Wallets y Multisig, Layer 2, stablecoins, defensa anti-drainers, DeFi y regulación MiCA.",
  openGraph: {
    title: "Cripto y Web3 Seguro desde Cero: Custodia, Smart Contracts y Prevención de Fraudes (2026)",
    description: "Comprende la arquitectura técnica de las redes blockchain, riesgos reales de DeFi y prácticas concretas de custodia segura sin promesas financieras.",
    url: "https://aldiadetodo.com/guias/cripto-web3-seguro",
    type: "article",
    images: [{ url: '/images/guias/cripto.png' }]
  },
  alternates: { canonical: '/guias/cripto-web3-seguro' },
};

const chapters = [
  { id: "01", label: "Qué es realmente una blockchain y cuándo NO tiene sentido usarla", href: "#blockchain-fundamentos" },
  { id: "02", label: "Criptografía asimétrica, clave privada y frase semilla BIP-39", href: "#claves-seed-bip39" },
  { id: "03", label: "Consenso PoW frente a PoS: cómo se aseguran las redes sin banco central", href: "#consenso-pow-pos" },
  { id: "04", label: "Bitcoin, modelo UTXO y canales rápidos como Lightning Network", href: "#bitcoin-utxo-lightning" },
  { id: "05", label: "Ethereum, gas, EVM y qué ejecuta exactamente un Smart Contract", href: "#ethereum-evm-contratos" },
  { id: "06", label: "Custodia en exchange frente a autocustodia: riesgos de cada modelo", href: "#exchange-vs-autocustodia" },
  { id: "07", label: "Hardware Wallets, entornos aislados y esquemas Multifirma (Multisig)", href: "#hardware-wallets-multisig" },
  { id: "08", label: "Layer 2, Rollups y por qué los puentes (bridges) son puntos críticos", href: "#layer2-rollups-bridges" },
  { id: "09", label: "Stablecoins: respaldo fiat, cripto-colateralizadas y riesgo de depeg", href: "#stablecoins-riesgos" },
  { id: "10", label: "Lectura de exploradores on-chain y verificación de transacciones", href: "#exploradores-onchain" },
  { id: "11", label: "Anatomía de fraudes: drainers, phishing, approve ilimitado y rug pulls", href: "#fraudes-drainers-phishing" },
  { id: "12", label: "Higiene de firmas: simuladores, revocación y segregación de wallets", href: "#segregacion-revocacion" },
  { id: "13", label: "Riesgos técnicos y financieros en DeFi: bugs, impermanent loss y liquidaciones", href: "#riesgos-defi" },
  { id: "14", label: "Privacidad, trazabilidad on-chain, regulación MiCA y fiscalidad", href: "#privacidad-mica-fiscalidad" },
  { id: "15", label: "Plan completo de respaldo físico de semilla y protocolo de contingencia", href: "#respaldo-contingencia" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Criptografía y Arquitectura Blockchain",
    subtitle: "Fundamentos técnicos, BIP-39, consenso PoW/PoS, Bitcoin y EVM",
    chapters: [
      { id: "cri-01", num: "01", label: "Qué es blockchain", href: "#blockchain-fundamentos" },
      { id: "cri-02", num: "02", label: "Claves y seed BIP-39", href: "#claves-seed-bip39" },
      { id: "cri-03", num: "03", label: "Consenso PoW y PoS", href: "#consenso-pow-pos" },
      { id: "cri-04", num: "04", label: "Bitcoin y UTXO", href: "#bitcoin-utxo-lightning" },
      { id: "cri-05", num: "05", label: "Ethereum y EVM", href: "#ethereum-evm-contratos" },
    ],
  },
  {
    levelNumber: 2,
    title: "Custodia, Redes L2 y Verificación",
    subtitle: "Exchange vs autocustodia, Hardware Wallets, L2, Stablecoins y exploradores",
    chapters: [
      { id: "cri-06", num: "06", label: "Custodia vs exchange", href: "#exchange-vs-autocustodia" },
      { id: "cri-07", num: "07", label: "Hardware y Multisig", href: "#hardware-wallets-multisig" },
      { id: "cri-08", num: "08", label: "Layer 2 y Bridges", href: "#layer2-rollups-bridges" },
      { id: "cri-09", num: "09", label: "Stablecoins y depeg", href: "#stablecoins-riesgos" },
      { id: "cri-10", num: "10", label: "Exploradores on-chain", href: "#exploradores-onchain" },
    ],
  },
  {
    levelNumber: 3,
    title: "Defensa Anti-Fraude, DeFi y Regulación",
    subtitle: "Drainers, segregación de wallets, riesgos DeFi y marco MiCA/fiscal",
    chapters: [
      { id: "cri-11", num: "11", label: "Drainers y phishing", href: "#fraudes-drainers-phishing" },
      { id: "cri-12", num: "12", label: "Simulación y revocación", href: "#segregacion-revocacion" },
      { id: "cri-13", num: "13", label: "Riesgos técnicos DeFi", href: "#riesgos-defi" },
      { id: "cri-14", num: "14", label: "Privacidad y MiCA", href: "#privacidad-mica-fiscalidad" },
    ],
  },
  {
    levelNumber: 4,
    title: "Respaldo y Continuidad",
    subtitle: "Custodia física sin fallos y protocolo de recuperación familiar",
    chapters: [
      { id: "cri-15", num: "15", label: "Respaldo y contingencia", href: "#respaldo-contingencia" },
    ],
  },
];

const glossaryTerms = [
  { term: "Blockchain (Cadena de Bloques)", definition: "Registro distribuido e inmutable organizado en bloques encadenados mediante hashes criptográficos validados por consenso sin servidor central único.", example: "Red Bitcoin o Ethereum" },
  { term: "Clave Privada", definition: "Número secreto de 256 bits que firma transacciones demostrando control matemático sobre fondos en una dirección; nunca debe compartirse ni subirse a internet.", example: "Secuencia hexadecimal guardada en chip seguro" },
  { term: "Frase Semilla (Seed Phrase BIP-39)", definition: "Lista ordenada de 12 o 24 palabras estandarizadas que permite reconstruir matemáticamente todas las claves derivadas de una wallet.", example: "Guardada en papel o placa metálica offline" },
  { term: "Cold Wallet / Hardware Wallet", definition: "Dispositivo físico dedicado que firma transacciones internamente sin exponer jamás la clave privada al navegador ni al ordenador conectado.", example: "Chip Secure Element con pantalla física para verificar destino" },
  { term: "Custodia vs Autocustodia", definition: "En custodia un tercero (exchange) guarda tus claves y asumes riesgo de contraparte; en autocustodia las guardas tú y asumes responsabilidad total del respaldo.", example: "Not your keys, not your coins" },
  { term: "Multisig (Multifirma)", definition: "Esquema donde hacen falta M de N firmas independientes (por ejemplo 2 de 3 dispositivos distintos) para mover fondos de una dirección.", example: "Vault 2-of-3 elimina punto único de fallo" },
  { term: "Smart Contract", definition: "Programa determinista desplegado en blockchain cuyo código y estado se ejecutan automáticamente cuando recibe transacciones válidas.", example: "Pool descentralizado o contrato de custodia" },
  { term: "Gas", definition: "Comisión pagada a los validadores en la moneda nativa de la red por el cómputo y almacenamiento consumidos al ejecutar una transacción.", example: "Gwei en Ethereum" },
  { term: "Layer 2 (Rollup)", definition: "Red secundaria que procesa transacciones más baratas y rápidas publicando resúmenes o pruebas criptográficas en la capa base (L1) para heredar seguridad.", example: "Arbitrum, Optimism, Base sobre Ethereum" },
  { term: "Bridge (Puente Cross-Chain)", definition: "Protocolo que bloquea activos en una cadena origen y emite representaciones en otra; históricamente es uno de los objetivos más atacados.", example: "Preferir depósitos directos de exchange antes que bridges poco auditados" },
  { term: "Wallet Drainer", definition: "Sitio malicioso de phishing que engaña al usuario para firmar permisos ocultos (approve / permit) vaciando tokens automáticamente.", example: "Clon falso de airdrop en anuncios" },
  { term: "Permiso ERC-20 (approve)", definition: "Autorización firmada en cadena que permite a un contrato gastar una cantidad (a veces ilimitada) de un token específico de tu dirección.", example: "Revisar y revocar permisos antiguos" },
  { term: "EIP-712", definition: "Estándar de Ethereum para mostrar firmas legibles estructuradas en pantalla en lugar de cadenas hexadecimales ciegas.", example: "Verificar dominio y monto exacto antes de firmar" },
  { term: "Stablecoin", definition: "Token diseñado para mantener paridad cercana a una divisa (ej. 1 USD) respaldado por reservas fiat, deuda pública o sobrecolateral cripto.", example: "Riesgo latente de depeg y bloqueo de emisor" },
  { term: "Impermanent Loss", definition: "Pérdida relativa de valor al aportar liquidez en un pool AMM frente a haber mantenido los dos tokens separados cuando sus precios divergen.", example: "Afecta a proveedores de liquidez DeFi" },
  { term: "Rug Pull", definition: "Fraude donde los creadores de un token o protocolo sin bloqueo retiran toda la liquidez o activan código oculto dejando a compradores con valor cero.", example: "Tokens nuevos sin auditoría ni liquidez bloqueada" },
  { term: "UTXO (Unspent Transaction Output)", definition: "Modelo contable usado por Bitcoin donde el saldo es la suma de salidas previas no gastadas, similar a billetes individuales que se gastan enteros dando cambio.", example: "Entender UTXOs evita comisiones altas futuras" },
  { term: "Reglamento MiCA", definition: "Marco normativo europeo unificado para mercados de criptoactivos que exige licencias, reservas en emisores de stablecoins y transparencia a proveedores.", example: "Mayor protección frente a plataformas no reguladas" },
];

const faqs = [
  {
    q: "¿Si pierdo o me roban mi frase semilla de 12/24 palabras, algún soporte técnico puede recuperarla?",
    a: "No. En autocustodia no existe botón de 'Olvidé mi contraseña' ni banco que revierta transacciones. Quien posee las 12 o 24 palabras (más eventual passphrase) controla los fondos matemáticamente desde cualquier lugar del mundo. Por eso nunca debes fotografiarla ni teclearla en formularios web."
  },
  {
    q: "¿Es seguro dejar criptoactivos en un exchange conocido en lugar de comprar una Hardware Wallet?",
    a: "Para importes pequeños de aprendizaje, usar un exchange grande regulado con 2FA por app/passkey física reduce el riesgo de cometer un error técnico propio. Sin embargo, asumes riesgo de contraparte (quiebra, hackeo o congelación). Para montos relevantes para tu patrimonio, aprender autocustodia o diversificar riesgos es fundamental."
  },
  {
    q: "¿Qué es el 'phishing de firma' y por qué no basta un antivirus tradicional?",
    a: "Un antivirus protege tu sistema operativo frente a archivos maliciosos, pero no impide que tú mismo firmes voluntariamente en tu wallet una transacción o permiso ERC-20 ilimitado en una web clonada. Leer qué estás firmando, usar simuladores y separar una wallet limpia (bóveda) de una wallet de pruebas (burner) es la defensa real."
  },
  {
    q: "¿Por qué las direcciones públicas empiezan igual o cambian según la red?",
    a: "En redes compatibles con Ethereum (EVM como Ethereum, Arbitrum, Polygon, Base) tu dirección 0x... suele coincidir, aunque cada red tiene su propio historial y token nativo para gas. Enviar por la red equivocada o sin verificar compatibilidad puede dejar fondos inaccesibles temporalmente."
  },
  {
    q: "¿Son realmente libres de riesgo las stablecoins vinculadas al dólar?",
    a: "No. Existen riesgos de depeg (pérdida temporal o permanente de la paridad 1:1), insolvencia o falta de auditoría transparente del emisor, bugs en contratos si son descentralizadas, y riesgo regulatorio o congelamiento de direcciones en emisores centralizados."
  },
  {
    q: "¿Las operaciones en blockchain son anónimas?",
    a: "En su gran mayoría (Bitcoin, Ethereum y sus L2) son seudónimas y completamente públicas: cualquiera puede inspeccionar saldos y flujos en un explorador y vincular direcciones con identidad real al pasar por exchanges regulados con KYC."
  },
  {
    q: "¿Tengo que declarar impuestos aunque no haya pasado mis criptoactivos a euros o dólares?",
    a: "En muchas jurisdicciones fiscales, permutar un token por otro, cobrar rendimientos DeFi/staking o pagar bienes con cripto ya constituye un evento fiscal sujeto a declaración y registro, no solo retirar a cuenta bancaria. Consulta las reglas tributarias vigentes en tu país."
  },
  {
    q: "¿Qué porcentaje de mi patrimonio tiene sentido asignar como máximo a criptoactivos?",
    a: "Debido a su alta volatilidad histórica (caídas superiores al 60–80 % en ciclos bajistas), muchos asesores prudentes sugieren no destinar jamás dinero necesario para emergencias ni metas de corto plazo, manteniendo una exposición pequeña que puedas soportar perder sin alterar tu vida."
  },
];

export default function GuiaCriptoSeguro() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Cripto y Web3 Seguro desde Cero: Custodia, Smart Contracts y Prevención de Fraudes (2026)',
    description: 'Manual técnico y de seguridad Web3 en 15 capítulos: BIP-39, autocustodia, hardware wallets, EVM, prevención de drainers, riesgos DeFi y marco regulatorio.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/cripto-web3-seguro',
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
            <div className="w-20 h-20 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-200 rotate-3 border-4 border-white">
              <Bitcoin className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Cripto y Web3 Seguro <span className="text-orange-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Domina la arquitectura técnica y la seguridad real antes de mover fondos: 15 capítulos sobre claves BIP-39, autocustodia, contratos inteligentes, prevención anti-drainers, riesgos DeFi y 6 checklists prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Key className="w-4 h-4 text-orange-600" /> 15 capítulos técnicos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-orange-600" /> Defensa Anti-Drainers</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-orange-600" /> 6 checklists + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Lock className="w-4 h-4 text-orange-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Cripto y Web3 Seguro desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/cripto.png" alt="Guía educativa sobre seguridad en blockchain, custodia y Web3" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y de riesgos (YMYL):</strong> Esta guía tiene fines estrictamente educativos y de ciberseguridad operativa; no constituye recomendación ni asesoría financiera, de inversión ni fiscal. Los criptoactivos presentan altísima volatilidad, fallos de código posibles en contratos inteligentes e irreversibilidad en transferencias, con riesgo real de pérdida total del capital expuesto.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-orange-500 pl-6 bg-orange-50/70 py-6 rounded-r-3xl pr-6">
            En Web3 no existen bancos ni soportes telefónicos que deshagan una transferencia equivocada o una firma maliciosa. Entender cómo funcionan las claves criptográficas, leer qué firmas antes de aprobarlo y aislar riesgos técnicos es obligatorio antes de usar cualquier protocolo.
          </p>

          <GuideProgressIndex guideSlug="cripto-web3-seguro" levels={levels} accentColor="orange" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Criptografía y Arquitectura Blockchain</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: qué resuelve una blockchain, claves BIP-39, consenso, Bitcoin y EVM.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="blockchain-fundamentos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 1. Qué es realmente una blockchain y cuándo NO tiene sentido usarla
          </h2>
          <p>
            Despojada de promesas comerciales, una <strong>blockchain</strong> es una base de datos replicada y de solo anexión (<em>append-only</em>) en la que cada nuevo bloque de transacciones incluye la huella criptográfica (<em>hash</em>) del bloque anterior. Si alguien intenta alterar un solo carácter de una transferencia antigua, el hash cambia por completo y rompe la cadena en miles de nodos independientes que verifican las mismas reglas matemáticas. Esa redundancia mundial hace la red resistente a la censura y a la manipulación unilateral, pero también la vuelve mucho más lenta y costosa por operación que un servidor convencional.
          </p>
          <p>
            Entender esta compensación te vacuna contra la mayoría de proyectos vacíos del ecosistema. Una cadena de bloques pública aporta valor genuino únicamente cuando varios participantes que no confían entre sí necesitan liquidar valor o verificar un estado compartido sin depender de un árbitro central único —por ejemplo, transferencias internacionales abiertas las 24 horas o activos digitales verificables sin cámara de compensación privada—. Cuando ya existe una empresa, universidad o entidad pública responsable del sistema, una base de datos relacional clásica como PostgreSQL ofrece miles de veces mayor velocidad, privacidad nativa y una fracción del coste.
          </p>
          <p>
            Antes de estudiar precios, tokens o protocolos, adopta un filtro técnico honesto: pregúntate siempre qué problema concreto requiere descentralización real y quién controla realmente las actualizaciones del sistema. Si un proyecto anuncia un token propio para resolver una tarea que funcionaría mejor con una cuenta bancaria o un servidor clásico, el riesgo de que el token exista solo para recaudar capital es muy elevado.
          </p>

          <ScenarioCompareCard
            title="Base de datos clásica (SQL) vs. Blockchain pública"
            subtitle="Criterio técnico para distinguir utilidad real de etiquetas de marketing."
            accentColor="orange"
            scenarios={[
              {
                label: "Base de datos SQL tradicional",
                badge: "Ideal en 95 % de apps",
                tone: "slate",
                metrics: [
                  { label: "Coste y latencia", value: "Milisegundos · céntimos/millón" },
                  { label: "Privacidad por defecto", value: "Control de acceso granular" },
                  { label: "Reversión de errores", value: "Posible vía administrador" },
                  { label: "Cuándo encaja", value: "Tiendas, ERP, historiales privados" }
                ],
                summary: "Máxima eficiencia cuando existe un operador identificable y responsable del servicio."
              },
              {
                label: "Blockchain pública abierta",
                badge: "Verificación sin árbitro",
                tone: "emerald",
                metrics: [
                  { label: "Coste y latencia", value: "Segundos–minutos · gas por tx" },
                  { label: "Transparencia", value: "Auditoría pública abierta 24/7" },
                  { label: "Reversión de errores", value: "Irreversible tras finalidad" },
                  { label: "Cuándo encaja", value: "Liquidación abierta sin intermediario" }
                ],
                summary: "Aporta valor real cuando múltiples partes independientes exigen neutralidad verificable."
              }
            ]}
            takeaway="Usar una blockchain para guardar datos privados o inventarios internos añade comisiones y exposición pública sin beneficio técnico."
          />

          <MythVsEvidenceCard
            title="Suponer que cualquier proyecto mejora solo por añadir 'Web3' o 'Blockchain'"
            mythLabel="Mito frecuente"
            myth="Almacenar datos privados de clientes, catálogos internos o votaciones cerradas en una cadena pública porque 'en blockchain todo es más moderno y seguro'."
            consequence="Asumes comisiones variables de red, latencia alta, rigidez ante errores y exposición permanente de datos sin ninguna ventaja práctica."
            evidenceLabel="Criterio técnico"
            evidence="Evaluar primero si existe necesidad real de neutralidad sin autoridad central; en caso contrario, utilizar bases de datos tradicionales con cifrado y copias auditadas."
            explanation="Una arquitectura correcta resuelve un cuello de botella real de confianza; si un único equipo puede pausar o editar la red a voluntad, ya tienes un servidor central disfrazado."
            source="NISTIR 8202 — Blockchain Technology Overview (National Institute of Standards and Technology)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Identifica un caso real donde una red pública verificable sin intermediario aporte ventaja clara y otro caso donde una base de datos clásica sea muy superior.",
              "Anota tres preguntas técnicas que harías antes de creer en cualquier nuevo proyecto que prometa 'descentralizar' un sector tradicional."
            ]}
            solutionText={`Comparativa directa:
• Encaja blockchain: liquidación internacional abierta 24/7 sin corresponsales bancarios o prueba pública inmutable de emisión de un activo digital.
• Encaja SQL clásico: inventario interno de una tienda, historiales clínicos confidenciales o sistema de citas médicas.
• Tres preguntas filtro: ¿Quién puede pausar el protocolo? ¿Para qué hace falta un token propio? ¿Por qué no bastaría una API clásica?`}
            solutionExplanation="Separar arquitectura útil de discurso comercial te protege desde el principio contra proyectos sin fundamento."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-01" accentColor="orange" objective="Comprendes la estructura real de bloques encadenados y cuándo aporta valor." />

          {/* CAP 2 */}
          <h2 id="claves-seed-bip39" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Key className="w-8 h-8 text-orange-600 shrink-0" /> 2. Criptografía asimétrica, clave privada y frase semilla BIP-39
          </h2>
          <p>
            Tu wallet cripto no «guarda monedas» dentro del teléfono ni del ordenador: tus activos viven siempre registrados en la cadena pública, y lo único que custodia tu wallet son las <strong>claves criptográficas</strong> que autorizan moverlos. Gracias a la criptografía asimétrica de curva elíptica, a partir de una <strong>clave privada</strong> secreta de 256 bits se deriva matemáticamente una clave pública y una dirección compartible. Cualquiera puede enviar fondos a tu dirección pública —como quien deposita un sobre en un buzón—, pero únicamente quien firma con la clave privada correspondiente puede abrirlo y gastar esos fondos.
          </p>
          <p>
            Para evitar que las personas tuvieran que copiar secuencias hexadecimales de 64 caracteres propensas a errores, el estándar <strong>BIP-39</strong> traduce 128 o 256 bits de entropía aleatoria (más un checksum de verificación) en una lista ordenada de <strong>12 o 24 palabras</strong> elegidas de un diccionario fijo de 2,048 términos. A partir de esa frase semilla maestra y mediante las rutas jerárquicas deterministas <strong>BIP-32 / BIP-44 / BIP-84</strong>, cualquier wallet compatible puede reconstruir todas tus direcciones de Bitcoin, Ethereum y redes derivadas incluso si pierdes o destruyes tu dispositivo original.
          </p>
          <p>
            Conviene entender el verdadero vector de ataque: adivinar una frase semilla de 12 palabras por fuerza bruta exigiría recorrer 2^128 combinaciones, una tarea físicamente inviable incluso para todos los superordenadores del planeta juntos. En la realidad, más del 99 % de los robos de semillas no ocurren por criptografía rota, sino por higiene humana: fotos en la galería sincronizada con la nube, copias en notas digitales, gestores comprometidos por malware <em>infostealer</em> o víctimas que teclean sus 12 palabras en una web de soporte falso.
          </p>

          <CodeBlock
            code={`# Jerarquía determinista real HD Wallet (BIP-39 -> BIP-32 -> BIP-44 / BIP-84)
Entropia aleatoria: 128 bits (+ 4 bits checksum) -> 12 palabras BIP-39
Entropia aleatoria: 256 bits (+ 8 bits checksum) -> 24 palabras BIP-39
        |
        v  PBKDF2-HMAC-SHA512 (2048 rondas + passphrase opcional)
Semilla Maestra (512 bits)
        |
        +--> m/84'/0'/0'/0/0   -> Bitcoin Native SegWit (bc1q...)
        +--> m/44'/60'/0'/0/0  -> Ethereum y redes EVM (0x...)

# Regla tecnica: la entropia y las palabras BIP-39 deben generarse y guardarse
# exclusivamente offline; cualquier copia en portapapeles, foto o nube rompe el aislamiento.`}
            language="text"
            title="Estructura técnica de derivación BIP-39 / BIP-44 / BIP-84"
          />

          <MythVsEvidenceCard
            title="Fotografiar la frase semilla o guardarla en la nube 'cifrada con contraseña'"
            mythLabel="Error crítico"
            myth="Hacer una foto rápida a las 12 o 24 palabras con el móvil, enviárselas por WhatsApp a un chat propio o guardarlas en un archivo de texto en Google Drive o iCloud."
            consequence="Las fotos se sincronizan automáticamente con copias en la nube y el malware infostealer rastrea archivos y capturas con listas BIP-39 para vaciar la wallet en segundos."
            evidenceLabel="Práctica recomendada"
            evidence="Anotar las palabras exclusivamente a mano en papel de archivo o grabarlas en una placa metálica offline, sin que jamás pasen por cámara, teclado conectado ni portapapeles."
            explanation="Una frase semilla generada offline que nunca tocó un dispositivo conectado a internet elimina casi por completo la superficie de robo remoto."
            source="Especificación estándar BIP-39 y guía oficial de seguridad de Ethereum.org"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Audita hoy la galería de fotos de tu móvil, tu papelera y tus notas en la nube para comprobar que no guardas fotos de claves maestras, códigos 2FA ni frases semilla antiguas.",
              "Explica con tus palabras la diferencia entre perder tu teléfono con una app de wallet instalada y perder la frase semilla de 12/24 palabras."
            ]}
            solutionText={`Diferencia operativa esencial:
• Perder el teléfono (conservando tu semilla offline): los fondos siguen seguros en la cadena; restauras la wallet en un dispositivo nuevo usando las 12/24 palabras (y trasladas por precaución si sospechas acceso al móvil).
• Perder la frase semilla sin otro respaldo: si el teléfono se rompe o se borra, los fondos quedan matemáticamente inaccesibles para siempre.`}
            solutionExplanation="Limpiar copias digitales olvidadas y separar dispositivo de respaldo cierra el fallo más común en autocustodia."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-02" accentColor="orange" objective="Entiendes cómo derivan las direcciones BIP-39 y por qué la semilla debe mantenerse offline." />

          {/* CAP 3 */}
          <h2 id="consenso-pow-pos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600 shrink-0" /> 3. Consenso PoW frente a PoS: cómo se aseguran las redes sin banco central
          </h2>
          <p>
            Sin un servidor maestro que decida qué saldo es válido, miles de nodos distribuidos por todo el mundo deben acordar el orden exacto de las transacciones e impedir que un mismo saldo se gaste dos veces (el problema del doble gasto). Los mecanismos de <strong>consenso</strong> resuelven ese acuerdo convirtiendo el engaño en una acción económicamente ruinosa para cualquier atacante. Los dos modelos dominantes hoy son <strong>Proof of Work (PoW)</strong>, empleado por Bitcoin, y <strong>Proof of Stake (PoS)</strong>, empleado por Ethereum desde su transición en 2022.
          </p>
          <p>
            En Proof of Work, los mineros invierten hardware especializado (ASIC) y electricidad real para resolver un acertijo criptográfico difícil de calcular pero instantáneo de verificar; reescribir bloques pasados exigiría controlar una fracción enorme de la potencia mundial y quemar energía sin garantía de recompensa. En Proof of Stake, los validadores bloquean capital nativo de la propia red como garantía económica: si validan correctamente obtienen comisiones e incentivos, pero si firman bloques contradictorios o intentan atacar la finalidad sufren una penalización automática llamada <strong>slashing</strong> que destruye parte de su capital bloqueado.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Mecanismo</th>
                  <th className="p-4 font-bold">Recurso comprometido</th>
                  <th className="p-4 font-bold">Penalización por ataque</th>
                  <th className="p-4 font-bold">Ejemplo principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Proof of Work (PoW)</td>
                  <td className="p-4 text-slate-700">Hardware ASIC + electricidad real</td>
                  <td className="p-4 text-slate-700">Gasto eléctrico perdido sin recompensa</td>
                  <td className="p-4 text-slate-700">Bitcoin</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Proof of Stake (PoS)</td>
                  <td className="p-4 text-slate-700">Capital nativo bloqueado por validadores</td>
                  <td className="p-4 text-slate-700">Quema/slashing directo de stake por conducta maliciosa</td>
                  <td className="p-4 text-slate-700">Ethereum (desde 2022)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Desde el punto de vista operativo, comprender el consenso importa por una razón muy práctica: la <strong>finalidad de las confirmaciones</strong>. Cuando alguien envía una transacción, primero entra en la sala de espera pública (<em>mempool</em>) con cero confirmaciones, donde aún podría reemplazarse pagando una comisión mayor (<em>Replace-By-Fee</em>). En Bitcoin, esperar entre 1 y 6 confirmaciones según el importe reduce progresivamente a casi cero la probabilidad de reorganización; en Ethereum PoS, un bloque alcanza finalidad económica determinista tras dos <em>epochs</em> (unos 13 minutos).
          </p>

          <MythVsEvidenceCard
            title="Dar por definitivo un pago relevante con cero confirmaciones en mempool"
            mythLabel="Error frecuente"
            myth="Entregar un producto, liberar fondos o dar por cerrada una operación grande nada más ver la transacción entrante 'Pendiente' con 0 confirmaciones."
            consequence="Una transacción sin confirmar puede ser reemplazada por el remitente mediante RBF (mayor comisión hacia otra dirección propia) o descartada si la red se congestiona."
            evidenceLabel="Práctica recomendada"
            evidence="Esperar confirmaciones proporcionales al importe: al menos 1–3 confirmaciones en Bitcoin para operaciones medianas (6 para cuantías altas) y bloque finalizado en Ethereum."
            explanation="La mempool es solo una cola de intenciones pendientes; únicamente los bloques confirmados y finalizados forman parte del registro consolidado."
            source="Documentación técnica de Bitcoin Core (BIP-125 RBF) y Ethereum Casper FFG"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Consulta en la sección de depósitos de un exchange regulado cuántas confirmaciones exige para acreditar Bitcoin frente a Ethereum o una Layer 2.",
              "Resume en una frase por qué atacar una red PoS conlleva destrucción directa de capital (slashing) frente al coste eléctrico hundido en PoW."
            ]}
            solutionText={`Referencia práctica habitual:
• Bitcoin: 1–3 confirmaciones (~10–30 minutos) para depósitos estándar; 6 confirmaciones (~60 min) en importes muy elevados.
• Ethereum L1: 32–64 slots (~6–13 minutos hasta finalidad económica).
• Resumen: PoW disuade ataques mediante gasto energético externo continuo; PoS los disuade confiscando el propio capital depositado como garantía por el validador.`}
            solutionExplanation="Conocer los tiempos normales de confirmación evita decisiones precipitadas si una transferencia tarda quince minutos en reflejarse."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-03" accentColor="orange" objective="Distingues seguridad física PoW frente a slashing PoS y confirmaciones reales." />

          {/* CAP 4 */}
          <h2 id="bitcoin-utxo-lightning" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Bitcoin className="w-8 h-8 text-orange-600 shrink-0" /> 4. Bitcoin, modelo UTXO y canales rápidos como Lightning Network
          </h2>
          <p>
            A diferencia de una cuenta bancaria que almacena un único número de saldo, Bitcoin funciona mediante el modelo contable <strong>UTXO (Unspent Transaction Output)</strong>. Piensa en cada ingreso que recibes en tu wallet como si fuera un billete o moneda independiente de un valor específico guardado en tu cartera. Si recibiste un único depósito de 0.50 BTC y pagas 0.12 BTC a un comercio con una comisión de 0.0001 BTC, la transacción consume por completo tu «billete» de 0.50 BTC y crea dos salidas nuevas: 0.12 BTC para el comercio y 0.3799 BTC de vuelta hacia una <strong>dirección de cambio</strong> controlada por tu propia wallet.
          </p>
          <p>
            Esta arquitectura tiene una consecuencia financiera directa que muchos usuarios descubren demasiado tarde: las comisiones en Bitcoin no dependen del valor en dólares que envías, sino del <strong>peso en bytes virtuales (vB)</strong> que ocupa tu transacción dentro del bloque. Mover un solo UTXO de $10,000 cuesta exactamente lo mismo que mover un solo UTXO de $50, pero reunir veinte micro-depósitos de $15 ocupa casi veinte veces más espacio. En momentos de congestión de red (por ejemplo, a 80 sat/vB), los UTXOs demasiado pequeños pueden volverse económicamente antieconómicos de gastar (lo que en la jerga técnica se llama <em>polvo</em> o <em>dust</em>).
          </p>
          <p>
            Para resolver micropagos diarios rápidos y casi gratuitos sin saturar la capa base, existe <strong>Lightning Network</strong>, una red de canales de pago bidireccionales que liquida miles de operaciones fuera de cadena y solo escribe la apertura y el cierre en la blockchain principal de Bitcoin. Para ahorro a largo plazo en capa base, la buena práctica consiste en retirar desde tu plataforma en lotes consolidados razonables y, si acumulas muchos UTXOs pequeños, consolidarlos hacia una sola dirección propia en fines de semana o periodos de comisiones mínimas.
          </p>

          <FormulaCard
            title="Peso de UTXOs y coste real de comisión en Bitcoin"
            formula="Comisión (sats) = Peso de la transacción (vBytes) × Tasa de red (sat/vB)"
            accentColor="orange"
            variables={[
              { symbol: "vBytes", label: "Tamaño de la tx: ~68 vB por cada entrada SegWit (UTXO) + ~31 vB por salida + ~11 vB cabecera" },
              { symbol: "sat/vB", label: "Precio del espacio en bloque medido en satoshis por byte virtual (1 BTC = 100,000,000 sats)" },
              { symbol: "Ratio comisión", label: "Porcentaje del saldo enviado que se pierde en comisiones al gastar UTXOs pequeños" }
            ]}
            example={{
              title: "Gastar 1 UTXO consolidado vs. 20 micro-UTXOs a 80 sat/vB (BTC = $80,000)",
              inputs: ["Tasa congestión: 80 sat/vB", "Caso A: 1 entrada (~141 vB)", "Caso B: 20 entradas (~1,433 vB)"],
              calculation: "Caso A (1 UTXO): 141 × 80 = 11,280 sats (≈ $9.02)\nCaso B (20 UTXOs): 1,433 × 80 = 114,640 sats (≈ $91.71 — casi 10 veces más caro)",
              result: "Consolidar UTXOs cuando la red está a 5–10 sat/vB ahorra más del 85 % en comisiones futuras"
            }}
            takeaway="Evita retirar micro-compras de $10 cada semana directo a tu bóveda on-chain: acumula un lote prudente antes de pasar a autocustodia."
          />

          <MythVsEvidenceCard
            title="Enviar decenas de micro-compras de $5 a una cold wallet sin vigilar UTXOs"
            mythLabel="Error frecuente"
            myth="Retirar automáticamente cada compra diaria de $5 o $10 hacia la capa base de Bitcoin sin pensar en el tamaño futuro de los fragmentos acumulados."
            consequence="Al acumular cien UTXOs minúsculos, si necesitas mover tus fondos durante una congestión de red, la comisión necesaria para agruparlos puede superar el valor de cada fragmento."
            evidenceLabel="Práctica recomendada"
            evidence="Acumular importes consolidados razonables antes de retirar on-chain, aprovechar periodos de baja tarifa (≤ 10 sat/vB) para consolidar UTXOs propios o usar Lightning para importes pequeños."
            explanation="Gestionar conscientemente el tamaño de tus UTXOs protege la liquidez futura de tus fondos cuando la demanda de espacio en bloque se dispara."
            source="Bitcoin Optech — Guías técnicas de consolidación de UTXOs y SegWit/Taproot"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Explica con tus palabras por qué al pagar 0.12 BTC desde un UTXO de 0.50 BTC aparece en el explorador una segunda dirección desconocida que recibe 0.3799 BTC.",
              "Calcula qué porcentaje de comisión pagas si retiras $40 con una tarifa fija de $4 frente a retirar $800 con los mismos $4."
            ]}
            solutionText={`Respuestas verificadas:
1. Esa segunda salida es tu propia dirección de cambio (change address), derivada automáticamente de tu misma frase semilla BIP-39, equivalente a pagar con un billete de $50 y guardar el cambio en otro compartimento de tu cartera.
2. Retirar $40 pagando $4 supone perder el 10.0 % de golpe en comisiones; retirar $800 pagando $4 reduce el coste al 0.50 %.`}
            solutionExplanation="Entender direcciones de cambio y umbrales eficientes evita sustos en exploradores y fugas silenciosas por tarifas."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-04" accentColor="orange" objective="Comprendes UTXOs, direcciones de cambio y cuándo usar capas rápidas como Lightning." />

          {/* CAP 5 */}
          <h2 id="ethereum-evm-contratos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 5. Ethereum, gas, EVM y qué ejecuta exactamente un Smart Contract
          </h2>
          <p>
            Mientras Bitcoin utiliza UTXOs centrados en transferencias de valor, Ethereum adopta un modelo de <strong>cuentas y estado global</strong> gestionado por la <strong>EVM (Ethereum Virtual Machine)</strong>. Existen dos tipos de cuentas: las cuentas externas controladas por tu clave privada (EOA) y las cuentas de <strong>Smart Contract</strong>, cuyo comportamiento está dictado por código público desplegado en la cadena. Cada operación que modifica ese estado consume unidades de cómputo llamadas <strong>gas</strong>, pagadas en ETH (en fracciones denominadas <em>Gwei</em>) bajo el mecanismo EIP-1559: una tarifa base que se quema según la congestión más una propina prioritaria para el validador.
          </p>
          <p>
            El término «contrato inteligente» induce a confusión porque no es ni inteligente ni un contrato legal por sí solo: es un programa determinista que ejecuta exactamente sus líneas de código, incluidos posibles errores lógicos o privilegios ocultos. Muchos protocolos populares despliegan contratos actualizables mediante un patrón <em>proxy</em>; si la llave de administración (<em>owner</em>) pertenece a una sola persona sin bloqueo temporal (<em>timelock</em>) ni multifirma independiente, el equipo creador podría alterar las reglas del contrato de la noche a la mañana.
          </p>
          <p>
            Además, el hecho de que un contrato sea código abierto (<em>open-source</em>) y haya pasado una auditoría no garantiza ausencia de fallos: cada año protocolos auditados pierden millones por errores de reentrancia, manipulación de oráculos de precio o bugs en integraciones nuevas. La señal más sólida de robustez técnica es el tiempo real operando en producción con capital en riesgo sin incidentes (efecto Lindy), combinado con varias auditorías independientes, recompensas públicas por hallazgo de bugs (<em>bug bounties</em>) y gobernanza con retraso temporal verificable.
          </p>

          <FormulaCard
            title="Cálculo real de comisión de gas en redes EVM (EIP-1559)"
            formula="Coste total (ETH) = Gas usado × (Base Fee + Priority Fee) ÷ 1,000,000,000"
            accentColor="orange"
            variables={[
              { symbol: "Gas usado", label: "Unidades de cómputo: 21,000 envío ETH simple · ~65,000 transferencia ERC-20 · ~180,000+ swap DeFi" },
              { symbol: "Base Fee", label: "Tarifa dinámica de la red expresada en Gwei (1 ETH = 10⁹ Gwei)" },
              { symbol: "Priority Fee", label: "Propina adicional en Gwei para inclusión rápida en el siguiente bloque" }
            ]}
            example={{
              title: "Transferencia de token ERC-20 en Ethereum L1",
              inputs: ["Gas usado: 65,000", "Base Fee: 12 Gwei", "Priority Fee: 1.5 Gwei", "ETH: $3,000"],
              calculation: "Coste en ETH = 65,000 × (12 + 1.5) ÷ 1,000,000,000 = 0.0008775 ETH\nCoste equivalente en dólares = 0.0008775 × $3,000 ≈ $2.63",
              result: "0.000878 ETH (≈ $2.63 en L1 frente a < $0.05 en un Rollup L2)"
            }}
            takeaway="Mantén siempre un pequeño saldo del token nativo de gas (ETH en Ethereum/Arbitrum/Base) antes de recibir tokens ERC-20, o no podrás moverlos."
          />

          <MythVsEvidenceCard
            title="Asumir que un protocolo 'open-source y auditado' está libre de fallos"
            mythLabel="Mito frecuente"
            myth="Depositar ahorros relevantes en un protocolo lanzado la semana pasada porque su página web muestra una insignia de auditoría y promete ser descentralizado."
            consequence="Errores lógicos no detectados, oráculos manipulables o claves de administrador centralizadas pueden vaciar el contrato en un solo bloque."
            evidenceLabel="Práctica recomendada"
            evidence="Verificar historial de funcionamiento real en producción (meses/años sin exploits), múltiples auditorías públicas legibles, existencia de timelock en cambios críticos y limitar siempre el capital expuesto."
            explanation="Una auditoría reduce riesgos conocidos en una fecha concreta, pero jamás equivale a un seguro contra bugs ni sustituye la gestión prudente del tamaño de posición."
            source="Rekt News Leaderboard y guías de seguridad Smart Contract de OpenZeppelin"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Calcula el coste en ETH y en dólares de una operación compleja de 220,000 unidades de gas con un Base Fee + Priority total de 25 Gwei suponiendo ETH a $3,000.",
              "Indica por qué una transferencia de USDC en Ethereum falla si tu dirección tiene 500 USDC pero 0 ETH."
            ]}
            solutionText={`Resolución numérica:
• Gas en ETH = 220,000 × 25 ÷ 1,000,000,000 = 0.0055 ETH.
• En dólares = 0.0055 × $3,000 = $16.50 en capa base L1.
• Por qué falla con 0 ETH: los validadores de la red cobran el gas únicamente en la moneda nativa (ETH), no en tokens ERC-20 como USDC.`}
            solutionExplanation="Comprobar gas antes de mover fondos evita dejar tokens varados y te ayuda a decidir cuándo operar en Layer 2."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos Criptográficos"
            question="¿Qué sucede si alguien obtiene acceso a tus 12 o 24 palabras de recuperación (frase semilla BIP-39)?"
            options={[
              "Puede derivar todas tus claves privadas desde cualquier dispositivo en cualquier lugar del mundo y transferir todos los fondos de forma irreversible",
              "No puede hacer nada sin conocer tu correo electrónico",
              "Solo puede ver el saldo sin mover fondos",
              "El soporte de la wallet bloquea automáticamente la cuenta por ubicación"
            ]}
            correctIndex={0}
            explanation="Correcto: la frase semilla equivale matemáticamente al control absoluto de la wallet; jamás debe digitalizarse ni compartirse."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-05" accentColor="orange" objective="Distingues cuenta EVM, cálculo de gas y riesgos reales en código de contratos." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Custodia, Redes L2 y Verificación</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: exchange vs autocustodia, Hardware Wallets, L2, Stablecoins y exploradores.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="exchange-vs-autocustodia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-orange-600 shrink-0" /> 6. Custodia en exchange frente a autocustodia: riesgos de cada modelo
          </h2>
          <p>
            Un debate habitual en cripto suele presentarse en blanco y negro, cuando en realidad elegir entre un exchange y la autocustodia no elimina el riesgo: <strong>cambia el tipo de riesgo que asumes</strong>. Al dejar fondos en un exchange centralizado no posees las claves privadas; eres acreedor de la plataforma y quedas expuesto al riesgo de contraparte (insolvencia, mala gestión interna como ocurrió en colapsos históricos del sector, bloqueo regulatorio o robo de tu sesión). Por el contrario, al pasar a autocustodia eliminas al intermediario, pero asumes el 100 % de la responsabilidad ante un error de respaldo, una pérdida física o una firma maliciosa.
          </p>
          <p>
            La transición sensata es progresiva y proporcional a tu dominio técnico y al capital en juego. Durante la fase inicial de aprendizaje con importes pequeños (por ejemplo ≤ $500), operar en un exchange grande y regulado endurecido con <strong>2FA por llave física FIDO2/Passkey o app TOTP</strong> —nunca por SMS—, correo exclusivo y lista blanca de direcciones de retiro con demora de 24–48 horas suele resultar más seguro que improvisar una autocustodia sin haber practicado restauraciones. Cuando el monto cobra relevancia patrimonial, migrar hacia autocustodia fría en Hardware Wallet elimina la dependencia de terceros.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Factor de riesgo</th>
                  <th className="p-4 font-bold">Custodia en Exchange</th>
                  <th className="p-4 font-bold">Autocustodia (Wallet Propia)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Control de claves</td>
                  <td className="p-4 text-slate-700">Plataforma tercera (eres acreedor)</td>
                  <td className="p-4 text-slate-700">100 % tuyo sin intermediario</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Riesgo principal</td>
                  <td className="p-4 text-slate-700">Quiebra, corralito, hackeo central o robo de sesión</td>
                  <td className="p-4 text-slate-700">Pérdida de seed phrase o firma maliciosa</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Protección clave</td>
                  <td className="p-4 text-slate-700">2FA con Passkey / TOTP (nunca SMS) + correo aislado</td>
                  <td className="p-4 text-slate-700">Hardware wallet + backup metálico offline</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Más importante aún que dónde custodias tus activos es <strong>cuánto de tu patrimonio total expones a un activo de volatilidad extrema</strong>. Históricamente los ciclos bajistas en cripto han registrado caídas del 65 % al 85 % desde máximos. Aplicar una arquitectura prudente tipo <strong>Barbell</strong> —manteniendo el 85–95 % de tu patrimonio en reserva de emergencia bancaria y activos diversificados tradicionales, y acotando la pata cripto a un porcentaje reducido— garantiza que incluso un desplome severo del -70 % tenga un impacto manejable sobre tu estabilidad financiera global.
          </p>

          <ScenarioCompareCard
            title="Custodia en Exchange regulado vs. Hardware Wallet fría / Multifirma"
            subtitle="Comparativa operativa para decidir el modelo adecuado según cuantía y experiencia."
            accentColor="orange"
            scenarios={[
              {
                label: "Exchange regulado endurecido",
                badge: "Aprendizaje / Liquidez",
                tone: "amber",
                metrics: [
                  { label: "Riesgo de contraparte", value: "Medio–Alto (tercero custodio)" },
                  { label: "Riesgo de error propio de seed", value: "Bajo (recuperación KYC)" },
                  { label: "Coste inicial de equipo", value: "$0" },
                  { label: "Uso aconsejado", value: "Importes pequeños o rampa fiat" }
                ],
                summary: "Cómodo para compras iniciales y conversión a divisa local si está protegido con Passkey/TOTP y whitelist de retiro."
              },
              {
                label: "Hardware Wallet fría / Multisig 2-de-3",
                badge: "Largo plazo",
                tone: "emerald",
                metrics: [
                  { label: "Riesgo de contraparte", value: "Cero (claves propias offline)" },
                  { label: "Riesgo de respaldo propio", value: "Controlado con backup metálico" },
                  { label: "Coste inicial de equipo", value: "$70–$220" },
                  { label: "Uso aconsejado", value: "Ahorro cripto relevante a largo plazo" }
                ],
                summary: "Aísla las claves en un chip dedicado con pantalla física y elimina el riesgo de insolvencia de plataformas."
              }
            ]}
            takeaway="Nunca pases de cero a autocustodia con todo tu capital el primer día: practica primero con $10–$20 todo el ciclo de envío, borrado y recuperación."
          />

          <FinanceCalculatorCard
            mode="barbell"
            title="Simulador de exposición cripto acotada (Protección patrimonial Barbell)"
            subtitle="Comprueba cómo limitar la exposición a activos de alta volatilidad al 5–15 % protege tu patrimonio total frente a una caída cripto del -70 %."
            accentColor="orange"
            defaults={{ totalCapital: 50000, safePct: 90, safeYield: 3.5, riskyDrawdown: 70 }}
          />

          <MythVsEvidenceCard
            title="Usar 2FA por SMS y contraseña repetida en tu cuenta de exchange"
            mythLabel="Error crítico"
            myth="Mantener la verificación en dos pasos mediante mensajes SMS junto con una contraseña reutilizada y sin lista blanca de direcciones de retiro."
            consequence="Mediante ingeniería social a la operadora telefónica (SIM swapping), un atacante clona tu línea, intercepta el SMS en minutos y retira todos los saldos."
            evidenceLabel="Práctica recomendada"
            evidence="Desactivar el SMS como 2FA, activar llave física FIDO2/Passkey o app TOTP, usar contraseña única en gestor cifrado y habilitar whitelist de retiros con espera de 24–48 horas."
            explanation="La demora obligatoria al añadir una nueva dirección de retiro te da margen de alerta y bloqueo incluso si alguien lograra robar tus credenciales."
            source="Recomendaciones de seguridad de cuentas de NIST SP 800-63B y exchanges regulados"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Si tienes cuenta en alguna plataforma cripto, verifica hoy que el SMS esté desactivado como método 2FA principal y sustituido por Passkey física o app autenticadora TOTP.",
              "Usa el simulador Barbell superior con tu propio patrimonio financiero estimado y fija por escrito el porcentaje máximo que tolerarías ver caer un 70 % sin perder el sueño."
            ]}
            solutionText={`Checklist inmediato de cuenta exchange:
1. Correo dedicado exclusivamente a finanzas (no usado en foros ni compras cotidianas).
2. Contraseña aleatoria ≥ 16 caracteres guardada en gestor cifrado.
3. 2FA por llave física o app TOTP (respaldo offline de códigos de recuperación).
4. Whitelist de direcciones de retiro activada con bloqueo temporal de 24–48 horas.`}
            solutionExplanation="Aislar el acceso de la plataforma y acotar el tamaño de tu exposición reduce simultáneamente el riesgo técnico y el riesgo financiero."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-06" accentColor="orange" objective="Evalúas riesgos reales entre custodia delegada y autocustodia personal." />

          {/* CAP 7 */}
          <h2 id="hardware-wallets-multisig" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 7. Hardware Wallets, entornos aislados y esquemas Multifirma (Multisig)
          </h2>
          <p>
            Una extensión de wallet instalada en el navegador de tu ordenador cotidiano convive en la misma memoria que tus descargas, pestañas, cookies y complementos de terceros. Aunque esté cifrada con contraseña, cada vez que la desbloqueas la clave privada se descifra en un entorno conectado a internet. Una <strong>Hardware Wallet</strong> resuelve esa exposición guardando la clave privada dentro de un chip aislado (<em>Secure Element</em>) que jamás envía la clave al ordenador: el ordenador solo le pasa una transacción sin firmar, el dispositivo te muestra dirección exacta e importe en su <strong>pantalla física confiable</strong> y, solo cuando pulsas los botones físicos, devuelve la firma criptográfica ya calculada.
          </p>
          <p>
            La seguridad de una Hardware Wallet empieza antes de encenderla: cómprala únicamente en la tienda oficial del fabricante, nunca de segunda mano ni en vendedores no autorizados. Al abrirla, comprueba que no trae ninguna tarjeta con palabras ya escritas —una estafa clásica donde el vendedor ya conoce la semilla—, actualiza el firmware oficial y genera una semilla completamente nueva ante tus ojos. Antes de mover fondos relevantes, realiza una <strong>prueba real de borrado y recuperación</strong> con cinco o diez dólares para confirmar al 100 % que anotaste correctamente cada palabra y sabes restaurarla sin nervios.
          </p>
          <p>
            Para patrimonios más elevados o tesorerías compartidas, el siguiente escalón técnico es la <strong>Multifirma (Multisig)</strong>, habitualmente en esquema <strong>2 de 3</strong> (por ejemplo mediante Safe en EVM o Miniscript/Sparrow en Bitcoin). Con tres llaves independientes guardadas en ubicaciones separadas, necesitas dos firmas para autorizar cualquier movimiento: si pierdes o se incendia una llave, las otras dos recuperan todos los fondos; si un ladrón roba una sola llave, no puede mover nada.
          </p>

          <ProtocolCard
            title="Protocolo de configuración, prueba de retiro y verificación de Hardware Wallet"
            subtitle="Completa estos 5 pasos en orden antes de transferir ahorros relevantes a autocustodia."
            duration="45 min"
            intensity="Obligatorio en estreno"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Compra oficial e inspección física del dispositivo",
                detail: "Adquiere el equipo directamente al fabricante, verifica que el paquete no incluya ninguna semilla pre-impresa y ejecuta la comprobación de autenticidad en la app oficial.",
                cue: "Si la caja trae palabras ya escritas o raspables, es una estafa segura: descártala."
              },
              {
                label: "Generación offline de semilla BIP-39 y PIN robusto",
                detail: "Genera las 12 o 24 palabras directamente en la pantalla del dispositivo sin cámaras cerca y escríbelas a mano verificando ortografía exacta del diccionario BIP-39.",
                cue: "Nunca teclees estas palabras en el ordenador ni las leas en voz alta."
              },
              {
                label: "Envío mínimo de prueba verificando en pantalla física",
                detail: "Envía una pequeña cantidad ($5–$15) a tu nueva dirección después de cotejar los caracteres mostrados en el ordenador contra la pantalla física del dispositivo.",
                cue: "Un malware puede alterar el portapapeles del PC, pero no la pantalla de tu hardware."
              },
              {
                label: "Simulacro real de borrado y restauración (Dry Run)",
                detail: "Anota tu dirección receptora, restablece el dispositivo de fábrica e introduce tus 12/24 palabras directamente en el dispositivo para confirmar que reaparece exactamente el mismo saldo y dirección.",
                cue: "Un respaldo nunca probado puede contener una palabra ilegible o en orden equivocado."
              },
              {
                label: "Separación física del dispositivo y el respaldo",
                detail: "Guarda la Hardware Wallet en un lugar seguro y la copia de seguridad en papel/metal en otra ubicación protegida de agua y fuego.",
                cue: "El dispositivo es reemplazable; la semilla es irremplazable."
              }
            ]}
            note="Recuerda: la pantalla del dispositivo físico es tu única fuente de verdad al confirmar direcciones de destino e importes."
          />

          <MythVsEvidenceCard
            title="Comprar una Hardware Wallet de segunda mano o usar una tarjeta pre-impresa"
            mythLabel="Trampa conocida"
            myth="Ahorrar $30 comprando un dispositivo abierto en un mercado de segunda mano o aceptar un cartón rascable incluido en la caja que dice 'Tus 24 palabras listas para usar'."
            consequence="El vendedor generó previamente esa frase semilla y monitoriza la dirección automáticamente; en cuanto transfieres tus ahorros, vacía la cuenta en segundos."
            evidenceLabel="Práctica recomendada"
            evidence="Comprar exclusivamente al fabricante o distribuidor autorizado oficial, verificar integridad del firmware y generar siempre una semilla aleatoria nueva en el propio dispositivo."
            explanation="En autocustodia, cualquier clave generada o vista previamente por un tercero deja de ser segura de forma permanente."
            source="Alertas de seguridad de fabricantes hardware (Trezor / Ledger / Coldcard)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Practica con una wallet de prueba vacía ($0) el proceso completo de anotar 12 palabras en papel, desinstalar/borrar la wallet de prueba y restaurarla verificando que coincide la misma dirección pública.",
              "Explica por qué un esquema Multisig 2-de-3 protege a la vez contra un incendio doméstico y contra el robo de una sola copia."
            ]}
            solutionText={`Ventaja matemática del Multisig 2-de-3:
• Contra pérdida física (incendio/olvido de 1 llave): te quedan 2 llaves válidas en otras ubicaciones para mover el 100 % de los fondos.
• Contra robo físico (alguien sustrae 1 llave): con 1 sola firma no puede gastar ni un céntimo, dándote tiempo de mover los fondos con tus otras 2 llaves.`}
            solutionExplanation="Practicar en vacío elimina el miedo técnico y te garantiza que sabrás actuar con calma si algún día necesitas recuperar un dispositivo."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-07" accentColor="orange" objective="Aplicas custodia aislada con verificación física y comprendes esquemas Multisig." />

          {/* CAP 8 */}
          <h2 id="layer2-rollups-bridges" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 8. Layer 2, Rollups y por qué los puentes (bridges) son puntos críticos
          </h2>
          <p>
            Cuando la red principal de Ethereum (Layer 1) sufre alta demanda, una simple operación puede costar entre $5 y $25 en gas. Para escalar sin sacrificar la seguridad de la capa base surgieron los <strong>Layer 2 Rollups</strong> —Optimistic Rollups como Arbitrum, Optimism o Base y ZK-Rollups—, que ejecutan cientos de transacciones por unos pocos céntimos ($0.01–$0.15) y publican periódicamente lotes comprimidos o pruebas criptográficas de validez en Ethereum L1. Sin embargo, no todos los Rollups tienen el mismo grado de descentralización: portales independientes como <strong>L2BEAT</strong> clasifican su madurez técnica (Stages 0, 1 y 2) y muestran si aún existen consejos de seguridad con capacidad de actualización rápida.
          </p>
          <p>
            Un error operativo muy frecuente al entrar en redes L2 involucra dos puntos: el <strong>gas nativo</strong> y la <strong>coincidencia exacta de red</strong>. En redes EVM, tu dirección <code>0x...</code> tiene el mismo aspecto en Ethereum, Arbitrum, Optimism, Polygon y Base, pero son redes separadas. Si recibes USDC en Arbitrum sin haber enviado antes unos pocos dólares en ETH por esa misma red Arbitrum, tus USDC quedarán bloqueados hasta que ingreses gas nativo. Igualmente, enviar tokens desde una Layer 2 hacia una dirección de depósito de exchange que solo escucha Ethereum L1 puede dejar el depósito perdido o exigir un proceso costoso de recuperación manual.
          </p>
          <p>
            Por último, trata los <strong>puentes cross-chain (bridges)</strong> externos con máxima cautela. Históricamente, los puentes entre cadenas concentran varios de los mayores hackeos del sector porque custodian enormes reservas de colateral en contratos complejos: si un puente sufre un exploit, los activos envueltos (<em>wrapped</em>) en la cadena destino pierden su respaldo real. Siempre que necesites entrar en una L2 consolidada, suele ser más económico y seguro retirar directamente por esa red desde un exchange regulado compatible o utilizar el puente oficial canónico del propio Rollup.
          </p>

          <MythVsEvidenceCard
            title="Enviar fondos desde una L2 a una dirección de exchange que solo admite Ethereum L1"
            mythLabel="Error frecuente"
            myth="Seleccionar la red más barata (por ejemplo Base o Arbitrum) al retirar o depositar USDC sin verificar si el destinatario soporta exactamente esa misma red."
            consequence="El depósito no se acredita automáticamente y muchas plataformas no recuperan envíos en redes no soportadas o cobran elevadas tarifas técnicas."
            evidenceLabel="Práctica recomendada"
            evidence="Cotejar uno a uno que Red de Salida = Red de Entrada, mantener siempre algo de gas nativo en la red destino y enviar primero un monto mínimo de prueba si es el primer envío."
            explanation="Que dos redes compartan el formato de dirección 0x... no significa que compartan saldos ni canales de recepción."
            source="L2BEAT Risk Framework y documentación oficial de depósitos multicadena"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Visita L2BEAT (l2beat.com) e inspecciona dos Rollups conocidos comparando su Stage de descentralización (0, 1 o 2) y sus riesgos de actualización.",
              "Anota qué token nativo necesitas tener disponible para pagar gas antes de mover tokens en Ethereum, Arbitrum, Base y Polygon."
            ]}
            solutionText={`Resumen de tokens nativos de gas por red:
• Ethereum L1, Arbitrum, Optimism y Base → ETH (en cada red respectiva).
• Polygon PoS → POL (antes MATIC).
• Regla de oro en L2: consulta siempre el Stage en L2BEAT y verifica que red origen = red destino antes de pulsar enviar.`}
            solutionExplanation="Consultar auditorías públicas de arquitectura evita depositar capital en redes jóvenes con controles centralizados ocultos."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-08" accentColor="orange" objective="Operas en Layer 2 verificando coincidencia exacta de red y minimizando bridges." />

          {/* CAP 9 */}
          <h2 id="stablecoins-riesgos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-orange-600 shrink-0" /> 9. Stablecoins: respaldo fiat, cripto-colateralizadas y riesgo de depeg
          </h2>
          <p>
            Que un token incorpore las letras «USD» o «EUR» en su nombre no lo convierte en un depósito bancario cubierto por un fondo de garantía estatal. Las <strong>stablecoins</strong> son representaciones digitales diseñadas para mantener una paridad aproximada de 1:1 con una divisa tradicional, pero su solidez depende enteramente del mecanismo que sostiene esa paridad en momentos de pánico de mercado. Conocer sus tres arquitecturas principales evita confundir estabilidad aparente con ausencia de riesgo.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tipo de Stablecoin</th>
                  <th className="p-4 font-bold">Mecanismo de respaldo</th>
                  <th className="p-4 font-bold">Riesgo principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Fiat-colateralizada regulada</td>
                  <td className="p-4 text-slate-700">Efectivo bancario y letras del Tesoro a corto plazo auditadas</td>
                  <td className="p-4 text-amber-700 font-semibold">Riesgo de emisor, quiebra bancaria o congelamiento de dirección</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Cripto-sobrecolateralizada</td>
                  <td className="p-4 text-slate-700">Exceso de colateral on-chain (ej. ≥ 150 %) con liquidaciones automáticas</td>
                  <td className="p-4 text-amber-700 font-semibold">Bugs en contratos, caídas extremas rápidas y dependencia de oráculos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Algorítmica sin colateral real</td>
                  <td className="p-4 text-slate-700">Incentivos de arbitraje con un segundo token volátil</td>
                  <td className="p-4 text-rose-700 font-semibold">Espiral de muerte y pérdida total de paridad (depeg irreversible)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Un segundo peligro frecuente son los rendimientos aparentemente «seguros» en dólares digitales. Cuando las letras del Tesoro a corto plazo pagan en torno al 3.5–4.5 % anual y una plataforma o protocolo anuncia un 15 % o 18 % «fijo y sin riesgo» sobre stablecoins, hazte siempre una pregunta financiera elemental: <strong>¿de dónde sale el 12 % adicional?</strong> En casi todos los casos procede de riesgo oculto de crédito (prestar tu capital a contrapartes apalancadas), incentivos temporales de un token inflacionario o exposición directa a contratos jóvenes sin historial.
          </p>
          <p>
            Por este motivo, el fondo de emergencia que cubre tus gastos vitales durante 3 a 6 meses jamás debe alojarse en stablecoins ni en pools DeFi: pertenece siempre a cuentas bancarias reguladas líquidas. Si utilizas stablecoins como puente operativo o liquidez temporal dentro del ecosistema cripto, revisa sus informes periódicos de atestación de reservas emitidos por firmas auditoras independientes y diversifica emisores cuando el importe sea relevante.
          </p>

          <MythVsEvidenceCard
            title="Tratar una stablecoin con 15 % APY como sustituto de tu cuenta de ahorros"
            mythLabel="Error grave"
            myth="Trasladar el fondo de emergencia familiar completo a una stablecoin algorítmica o a un protocolo de rendimiento nuevo atraído por un 15–20 % anual."
            consequence="Un depeg brusco, una pausa de retiros o un hackeo del contrato puede borrar de un día para otro dinero reservado para emergencias reales."
            evidenceLabel="Práctica recomendada"
            evidence="Mantener siempre el 100 % del fondo de emergencia vital en entidades bancarias reguladas con garantía de depósitos y exigir informes verificables de reservas en cualquier stablecoin operativa."
            explanation="El rendimiento extraordinario en finanzas siempre compensa un riesgo oculto; cuando no identificas cuál es el riesgo, normalmente el riesgo eres tú."
            source="Análisis post-mortem de episodios de depeg (UST 2022, SVB/USDC 2023) y ESMA MiCA"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Localiza el último informe mensual de atestación de reservas de una stablecoin fiat-colateralizada regulada y comprueba qué porcentaje está en letras del Tesoro a corto plazo frente a efectivo.",
              "Anota tres señales de alerta que te harían rechazar de inmediato una oferta de rendimiento anual en stablecoins."
            ]}
            solutionText={`Tres señales claras de alerta en rendimientos sobre stablecoins:
1. Rentabilidad prometida muy superior al tipo libre de riesgo del Tesoro sin explicar quién paga el interés ni con qué colateral.
2. Ausencia de atestaciones independientes mensuales o respaldo basado en tokens propios ilíquidos.
3. Bloqueos obligatorios prolongados sin posibilidad de auditoría on-chain de las reservas.`}
            solutionExplanation="Exigir transparencia verificable separa liquidez operativa prudente de promesas insostenibles."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-09" accentColor="orange" objective="Distingues modelos de respaldo en stablecoins y detectas riesgos de depeg." />

          {/* CAP 10 */}
          <h2 id="exploradores-onchain" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 10. Lectura de exploradores on-chain y verificación de transacciones
          </h2>
          <p>
            Las interfaces web de wallets y aplicaciones descentralizadas pueden mostrar saldos desactualizados por caché, sufrir caídas o incluso ser clonadas por atacantes. Aprender a consultar directamente un <strong>explorador de bloques público</strong> —como Etherscan, Arbiscan, Basescan o Mempool.space— te otorga verificación independiente de primera mano sobre lo que realmente quedó grabado en la cadena.
          </p>
          <p>
            Al inspeccionar cualquier transacción mediante su identificador (<em>TxHash</em>), comprueba cinco campos clave: el campo <strong>Status</strong> (si indica <em>Failed</em> o <em>Reverted</em>, los fondos no se transfirieron aunque hayas pagado el gas), el remitente (<em>From</em>), el contrato o destinatario exacto (<em>To / Interacted With</em>), la sección <strong>Token Transfers</strong> para ver qué activos se movieron realmente y el número de confirmaciones. Asimismo, cuando operes con tokens, recuerda que el nombre y el ticker son texto libre duplicable: cualquiera puede desplegar en dos minutos un token falso llamado «USDC». Lo único irrepetible es su <strong>Contract Address</strong> oficial.
          </p>
          <p>
            En redes EVM existe además un mecanismo técnico de protección contra errores tipográficos llamado <strong>checksum EIP-55</strong>, que combina letras mayúsculas y minúsculas calculadas a partir del hash Keccak-256 de la dirección. Verificar la dirección completa —incluidos bloques centrales y no únicamente los cuatro primeros y últimos caracteres— protege tanto frente a errores de copiado como frente a ataques modernos de <em>address poisoning</em>.
          </p>

          <CodeBlock
            code={`# 1) Verificación técnica de dirección con Checksum EIP-55 (mayúsculas/minúsculas significativas)
Dirección oficial (EIP-55 válida):  0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed
Clon address poisoning (trampa):    0x5aAe90418c72B10e4F3120aB981122C4d09BeAed
                                     ^^^^  [bloque central COMPLETAMENTE distinto]  ^^^^

# 2) Inspección de recibo real ERC-20 en explorador (ej. Etherscan)
TxHash:        0x8f3a...91c4
Status:        Success (18 Block Confirmations)
MethodID:      0xa9059cbb  -> transfer(address _to, uint256 _value)
Token Contract: 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48  (USDC oficial verificado)
Amount:        100.00 USDC`}
            language="text"
            title="Inspección técnica real: Checksum EIP-55 y recibo ERC-20 on-chain"
          />

          <MythVsEvidenceCard
            title="Buscar un token únicamente por su nombre o ticker en un DEX"
            mythLabel="Error frecuente"
            myth="Teclear el nombre de un proyecto en el buscador de un exchange descentralizado y seleccionar el primer resultado que coincide con el logotipo y el ticker."
            consequence="Estafadores despliegan clones idénticos que permiten comprar pero contienen código malicioso que bloquea la venta posterior (honeypot)."
            evidenceLabel="Práctica recomendada"
            evidence="Copiar siempre la Contract Address verificada desde la documentación oficial del proyecto o el explorador principal y comprobar código fuente verificado y liquidez real."
            explanation="En blockchain el ticker es solo una etiqueta decorativa; la dirección hexadecimal del contrato es la única identidad verificable."
            source="Estándar EIP-55 y documentación oficial de verificación en Etherscan"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Abre etherscan.io o mempool.space e inspecciona cualquier transacción reciente identificando Status, Timestamp, comisión pagada y direcciones exactas.",
              "Compara las dos direcciones del bloque técnico superior e identifica por qué mirar solo los cuatro primeros y cuatro últimos caracteres falla ante el address poisoning."
            ]}
            solutionText={`Puntos de control en cualquier explorador:
• Status = Success (nunca asumir éxito sin comprobarlo).
• Contract Address exacta en la pestaña Token Transfers.
• Cotejo de 6+ caracteres al principio, 6+ en el centro y 6+ al final (o uso exclusivo de libreta de direcciones propia guardada).`}
            solutionExplanation="Leer el registro directo en cadena te libera de confiar ciegamente en interfaces intermedias."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Custodia y Redes"
            question="¿Cuál es el error más grave al transferir tokens desde un exchange hacia tu wallet en redes EVM/L2?"
            options={[
              "Seleccionar una red de retiro distinta de la que escucha la dirección destino o no verificar la Contract Address oficial del token",
              "Enviar primero una transacción pequeña de prueba",
              "Confirmar la dirección en la pantalla física de una Hardware Wallet",
              "Usar 2FA mediante Passkey o app TOTP"
            ]}
            correctIndex={0}
            explanation="Correcto: comprobar red exacta, dirección completa (no solo primeros 4 dígitos) y probar con monto mínimo previene pérdidas irreversibles."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-10" accentColor="orange" objective="Verificas transacciones y contratos directamente en exploradores públicos." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Defensa Anti-Fraude, DeFi y Regulación</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: drainers, segregación de wallets, riesgos DeFi y marco MiCA.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="fraudes-drainers-phishing" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-orange-600 shrink-0" /> 11. Anatomía de fraudes: drainers, phishing, approve ilimitado y rug pulls
          </h2>
          <p>
            La inmensa mayoría de los robos actuales en Web3 no explotan vulnerabilidades matemáticas ni necesitan tu contraseña: son operaciones de ingeniería social diseñadas para inducir urgencia y hacer que <strong>tú mismo firmes una autorización de gasto</strong>. Los vectores más frecuentes son anuncios patrocinados en buscadores que imitan letra por letra un dominio legítimo (cambiando un carácter homográfico), cuentas secuestradas en redes sociales anunciando un supuesto «airdrop por tiempo limitado» y falso soporte técnico en Telegram o Discord que envía un enlace para «sincronizar tu wallet».
          </p>
          <p>
            Cuando conectas tu wallet a un sitio malicioso (<strong>wallet drainer</strong>), no te pide una transferencia obvia; solicita que firmes un permiso ERC-20 <code>approve(spender, MAX_UINT256)</code>, una autorización total de colección <code>setApprovalForAll</code> o una firma fuera de cadena <strong>EIP-712 Permit</strong>. Esta última es especialmente peligrosa porque ni siquiera te cuesta gas al firmarla, pero entrega al atacante un cheque firmado válido que él mismo envía a la cadena segundos después para vaciar tus tokens al instante.
          </p>
          <p>
            Otro ataque silencioso cada vez más extendido es el <strong>address poisoning</strong>: bots vigilan tus transacciones públicas y te envían transferencias falsas de $0 desde direcciones generadas para coincidir en los primeros cuatro y últimos cuatro caracteres con una dirección habitual tuya. Si más tarde entras a tu historial reciente y copias esa dirección de memoria visual rápida, envías tus fondos directamente al atacante. La defensa es radicalmente simple: accede siempre por marcadores verificados y jamás copies direcciones de destino desde tu historial de movimientos entrantes.
          </p>

          <CodeBlock
            code={`# Anatomía técnica de una firma MALICIOSA vs. Aprobación Segura (ERC-20 / EIP-712)

[PELIGRO — Aprobación ilimitada en contrato desconocido]
MethodID: 0x095ea7b3  -> approve(address spender, uint256 amount)
spender:  0xMaliciosoDrainer...
amount:   0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
          (= 2^256 - 1 = UNLIMITED -> autoriza vaciar TODO tu saldo actual y futuro)

[PELIGRO — Firma off-chain EIP-712 Permit sin gas]
primaryType: "Permit"
message:     { owner: 0xTuWallet, spender: 0xDrainer, value: MAX_UINT256, deadline: ... }
-> RECHAZAR si el dominio no es 100% oficial y verificado por marcador.

[PRÁCTICA SEGURA — Aprobación de monto exacto en protocolo auditado]
spender:  0xRouterOficialVerificado
amount:   100.000000 USDC  (solo el importe exacto de la operación actual)`}
            language="text"
            title="Inspección de calldata ERC-20 approve y firma EIP-712 Permit"
          />

          <MythVsEvidenceCard
            title="Copiar direcciones del historial mirando solo primeros y últimos 4 caracteres"
            mythLabel="Error frecuente"
            myth="Abrir la lista de transacciones recientes de tu wallet, reconocer visualmente '0x5aAe...eAed' y copiarla rápido para enviar un depósito importante."
            consequence="El address poisoning inyecta transacciones falsas con extremos idénticos para que pegues la dirección del atacante y pierdas los fondos de forma irreversible."
            evidenceLabel="Práctica recomendada"
            evidence="Usar únicamente tu libreta de direcciones guardada y verificada, revisar bloques centrales completos y cotejar la dirección final en la pantalla física de tu Hardware Wallet."
            explanation="Los atacantes generan millones de direcciones vanidad por segundo para imitar 8 caracteres en los extremos, pero no pueden duplicar los 40 caracteres completos."
            source="Informes de inteligencia de amenazas Web3 (Scam Sniffer / Chainalysis)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Guarda hoy en una carpeta dedicada de marcadores del navegador los dominios oficiales exactos de tus exchanges, exploradores y herramientas Web3 para no entrar jamás desde buscadores.",
              "Identifica dos señales inmediatas dentro de una ventana emergente de firma que te obligan a pulsar 'Rechazar' sin dudarlo."
            ]}
            solutionText={`Dos banderas rojas inmediatas al firmar:
1. Aparece 'Unlimited / MAX_UINT' o 'setApprovalForAll' en un sitio donde solo esperabas iniciar sesión o reclamar algo.
2. El mensaje EIP-712 solicita un 'Permit' (autorización de gasto de tokens) cuando creías estar firmando únicamente un mensaje de autenticación.`}
            solutionExplanation="Los marcadores verificados bloquean la entrada a clones en anuncios y leer cada parámetro antes de aprobar detiene a los drainers."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-11" accentColor="orange" objective="Identificas permisos ilimitados, address poisoning y clonación de sitios." />

          {/* CAP 12 */}
          <h2 id="segregacion-revocacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 12. Higiene de firmas: simuladores, revocación y segregación de wallets
          </h2>
          <p>
            En ciberseguridad profesional nadie protege un sistema asumiendo que jamás cometerá un error humano; se diseña para que, si ocurre un fallo, el daño quede estrictamente contenido. En Web3 ese principio se traduce en la <strong>segregación de wallets en tres niveles</strong>: una <strong>Bóveda Fría (Vault)</strong> que alberga el grueso del ahorro a largo plazo y tiene prohibido conectarse jamás a páginas web o contratos externos; una <strong>Wallet Operativa</strong> con saldo acotado para protocolos maduros y auditados; y una <strong>Wallet Burner</strong> con unos pocos dólares exclusivos para pruebas nuevas o minteos.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Nivel de Wallet</th>
                  <th className="p-4 font-bold">Uso permitido</th>
                  <th className="p-4 font-bold">Exposición Web</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">1. Bóveda Fría (Vault)</td>
                  <td className="p-4 text-slate-700">Almacenamiento largo plazo</td>
                  <td className="p-4 text-emerald-700 font-semibold">CERO (solo recibe y envía hacia Wallet 2)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Wallet Operativa</td>
                  <td className="p-4 text-slate-700">Protocolos auditados conocidos</td>
                  <td className="p-4 text-amber-700 font-semibold">Limitada con simulador + aprobación exacta</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Wallet Burner</td>
                  <td className="p-4 text-slate-700">Probar apps nuevas o minteos</td>
                  <td className="p-4 text-slate-700">Solo saldo mínimo indispensable para la prueba</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Junto a la compartimentación, incorpora dos hábitos preventivos que reducen el riesgo de drainer a una fracción mínima. Primero, utiliza wallets o extensiones con <strong>simulación previa de transacciones</strong> (como Rabby o Pocket Universe), que ejecutan en seco el resultado antes de que firmes y te muestran en lenguaje claro qué activos salen y cuáles entran. Segundo, realiza una rutina mensual de <strong>revocación de permisos ERC-20 antiguos</strong> con herramientas reconocidas como Revoke.cash: si un protocolo legítimo que usaste hace ocho meses sufre un hackeo hoy y aún conserva un permiso ilimitado sobre tu wallet operativa, los atacantes podrían drenar tus fondos sin que toques el teclado.
          </p>

          <ProtocolCard
            title="Protocolo mensual de higiene y revocación de permisos Web3"
            subtitle="Rutina de 15 minutos para auditar autorizaciones activas y mantener limpia tu superficie de ataque."
            duration="15 min/mes"
            intensity="Mantenimiento preventivo"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Abrir herramienta de auditoría desde marcador verificado",
                detail: "Accede a Revoke.cash o al comprobador oficial de aprobaciones del explorador (Etherscan Token Approvals) únicamente desde favoritos.",
                cue: "Nunca hagas clic en anuncios patrocinados al buscar herramientas de revocación."
              },
              {
                label: "Inspeccionar solo la Wallet Operativa (o pegar dirección pública sin conectar)",
                detail: "Revisa tus permisos activos en todas las redes que utilices (Ethereum, Arbitrum, Base, Polygon) sin conectar jamás tu Bóveda Fría.",
                cue: "La consulta de permisos es de solo lectura; solo necesitas conectar para enviar la tx de revocación."
              },
              {
                label: "Revocar autorizaciones ilimitadas o en desuso",
                detail: "Elimina cualquier aprobación otorgada a protocolos que ya no utilizas o cuyo importe figure como 'Unlimited' (fija el permiso a 0).",
                cue: "Prioriza revocar permisos sobre stablecoins y tokens de mayor saldo."
              },
              {
                label: "Confirmar que tu Bóveda Fría mantiene 0 aprobaciones",
                detail: "Consulta públicamente la dirección de tu Vault en el explorador para confirmar que nunca ha firmado ningún approve ni interacción con contratos terceros.",
                cue: "Si la Bóveda solo transfiere hacia tu Wallet Operativa, su exposición a contratos es cero."
              },
              {
                label: "Adoptar aprobación exacta en futuras operaciones",
                detail: "Cada vez que apruebes un gasto nuevo en tu Wallet Operativa, edita el límite al importe exacto de esa operación y exige una simulación limpia en pantalla.",
                cue: "Rechazar una firma confusa cuesta $0; aceptarla puede costar el saldo entero."
              }
            ]}
            note="Programa un recordatorio el día 1 de cada mes para ejecutar esta revisión en menos de 15 minutos."
          />

          <MythVsEvidenceCard
            title="Ignorar alertas rojas del simulador de transacciones por costumbre"
            mythLabel="Error frecuente"
            myth="Ver un aviso en rojo de 'Balance changes: -All Tokens' o 'Contract unverified / Phishing detected' y pulsar Confirmar pensando que es un aviso genérico sin importancia."
            consequence="Anulas la última barrera automática diseñada precisamente para detectar que la transacción vacía tus fondos sin entregar nada a cambio."
            evidenceLabel="Práctica recomendada"
            evidence="Detenerte de inmediato ante cualquier simulación que no entiendas con claridad absoluta, cerrar la pestaña y verificar el dominio y el contrato por canales oficiales."
            explanation="Ante la mínima duda frente a una firma Web3, la decisión correcta es siempre rechazar primero e investigar después."
            source="Documentación de seguridad de Rabby Wallet y Revoke.cash"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Dibuja la distribución porcentual de tus tres niveles de wallet (por ejemplo 85 % Bóveda Fría, 13 % Operativa, 2 % Burner) y escribe qué acciones están prohibidas en cada una.",
              "Consulta en solo lectura (pegando una dirección pública, sin conectar claves) el panel Token Approvals de un explorador para familiarizarte con cómo se visualizan permisos activos."
            ]}
            solutionText={`Regla de oro por nivel:
• Bóveda Fría (85 %): prohibido conectar a cualquier dApp, prohibido firmar mensajes EIP-712 o approve. Solo envía/recibe.
• Operativa (13 %): solo protocolos auditados con trayectoria, simulación activa y revocación mensual.
• Burner (2 %): saldo mínimo desechable para pruebas; si se compromete, el daño máximo es irrelevante.`}
            solutionExplanation="Compartimentar wallets funciona igual que los mamparos estancos de un barco: una brecha en un compartimento no hunde el patrimonio."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-12" accentColor="orange" objective="Aislas riesgos con wallets segregadas, simuladores y revocación periódica." />

          {/* CAP 13 */}
          <h2 id="riesgos-defi" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600 shrink-0" /> 13. Riesgos técnicos y financieros en DeFi: bugs, impermanent loss y liquidaciones
          </h2>
          <p>
            Las finanzas descentralizadas (DeFi) sustituyen intermediarios humanos por contratos inteligentes encadenados que operan 24 horas al día, 365 días al año. Esa composición modular —a menudo descrita como «piezas de Lego financieras»— permite crear mercados de intercambio y préstamos sin permiso, pero también <strong>apila riesgos en cadena</strong>: si depositas un token en un agregador que a su vez lo invierte en un protocolo de préstamos dependiente de un oráculo de precios y una stablecoin, un fallo en cualquiera de esos cuatro eslabones afecta directamente a tu depósito.
          </p>
          <p>
            Al aportar liquidez en un creador de mercado automatizado (AMM) en proporción 50/50 entre dos activos, asumes además la <strong>Pérdida Impermanente (Impermanent Loss)</strong>. Cuando el precio relativo de uno de los dos tokens cambia con fuerza frente al otro, el algoritmo del pool rebalancea automáticamente tus reservas vendiendo parte del activo que sube y comprando más del que baja. Si la divergencia es grande —por ejemplo, un activo se duplica o se multiplica por cuatro—, el valor total de tu posición en el pool resulta inferior al que habrías tenido simplemente conservando ambos tokens en tu wallet, salvo que las comisiones cobradas superen con claridad esa diferencia.
          </p>
          <p>
            En protocolos de préstamo con colateral (<em>lending</em>), el riesgo más destructivo es la <strong>liquidación automática</strong>. Un préstamo DeFi exige depositar más colateral que deuda (sobrecolateralización) y vigila tu solvencia en tiempo real mediante el <strong>Health Factor</strong>. Si el valor de tu colateral cae durante la madrugada y el Health Factor baja de 1.0, bots liquidadores ejecutan la venta forzosa en cuestión de segundos con una penalización inmediata del 5 % al 10 %, sin llamadas de aviso ni margen hasta el lunes.
          </p>

          <FormulaCard
            title="Impermanent Loss en un pool AMM estándar (50/50)"
            formula="Impermanent Loss (%) = [ (2 × √r) ÷ (1 + r) − 1 ] × 100"
            accentColor="orange"
            variables={[
              { symbol: "r", label: "Ratio de cambio de precio entre los dos tokens (ej. r = 2 si un activo duplica su valor frente al otro)" },
              { symbol: "IL (%)", label: "Diferencia porcentual negativa frente a simplemente haber mantenido los dos activos separados (HODL)" }
            ]}
            example={{
              title: "Divergencia de precio x2 y x4 en un pool ETH/USDC sin contar comisiones",
              inputs: ["Caso A: precio sube x2 (r = 2)", "Caso B: precio sube x4 (r = 4)"],
              calculation: "Caso A (r = 2): (2 × √2) ÷ (1 + 2) − 1 = 2.8284 ÷ 3 − 1 = −5.72 %\nCaso B (r = 4): (2 × √4) ÷ (1 + 4) − 1 = 4 ÷ 5 − 1 = −20.00 %",
              result: "Con subida x2 pierdes −5.72 % relativo · Con x4 pierdes −20.00 % relativo (aún mayor en liquidez concentrada)"
            }}
            takeaway="Antes de aportar liquidez por un APY llamativo, calcula si las comisiones netas compensan realmente el Impermanent Loss esperado y el riesgo de contrato."
          />

          <FormulaCard
            title="Health Factor y distancia a liquidación en préstamos DeFi"
            formula="Health Factor = (Colateral USD × Umbral de liquidación) ÷ Deuda USD"
            accentColor="orange"
            variables={[
              { symbol: "Colateral USD", label: "Valor de mercado actual de los activos depositados como garantía" },
              { symbol: "Umbral liq.", label: "Porcentaje máximo admitido por el protocolo antes de liquidar (ej. 0.80 = 80 %)" },
              { symbol: "Deuda USD", label: "Importe total prestado más intereses devengados" },
              { symbol: "Caída admisible", label: "Margen porcentual que puede caer el colateral antes de tocar HF = 1.0: (1 − 1 ÷ HF) × 100" }
            ]}
            example={{
              title: "Préstamo prudente vs. apalancamiento ajustado",
              inputs: ["Colateral: $4,000", "Umbral liquidación: 80 % (0.80)", "Deuda: $1,200"],
              calculation: "Health Factor = ($4,000 × 0.80) ÷ $1,200 = $3,200 ÷ $1,200 = 2.67\nCaída admisible = (1 − 1 ÷ 2.67) × 100 = 62.5 % de margen de caída",
              result: "HF 2.67 → resiste caída del −62.5 % (mientras HF 1.15 se liquida con una vela del −13 %)"
            }}
            takeaway="En mercados que operan 24/7 con caídas intradía del 20–30 %, nunca utilices apalancamiento ajustado ni arriesgues en DeFi capital que comprometa tus metas personales."
          />

          <MythVsEvidenceCard
            title="Abrir préstamos DeFi apalancados con Health Factor cercano a 1.1"
            mythLabel="Error grave"
            myth="Depositar $1,000 en un activo volátil para pedir $750 prestados (HF ≈ 1.07) confiando en que 'podré añadir más colateral si empieza a bajar'."
            consequence="Una caída nocturna del 10–25 % o una congestión de gas impide reaccionar a tiempo y activa liquidación automática con penalización del 5–10 % en el peor precio posible."
            evidenceLabel="Práctica recomendada"
            evidence="Evitar apalancamiento sobre activos volátiles; si utilizas préstamos con fines técnicos concretos, mantener un Health Factor ultraconservador (≥ 2.5–3.0) y alertas automatizadas."
            explanation="El código del protocolo liquida de forma determinista en el mismo bloque donde el colateral cruza el umbral, sin esperar horarios bancarios ni excepciones."
            source="Documentación técnica de riesgos de Aave v3 y Uniswap AMM"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Calcula el Health Factor y la caída porcentual que soportaría una posición de $2,000 en colateral (umbral 80 %) si pides $1,000 prestados frente a pedir $500.",
              "Anota qué porcentaje máximo de tu pata cripto asignarías a un único protocolo DeFi nuevo para evitar que un bug comprometa todo tu capital."
            ]}
            solutionText={`Cálculo comparativo:
• Pidiendo $1,000: HF = ($2,000 × 0.80) ÷ $1,000 = 1.60 → una caída del 37.5 % activa liquidación.
• Pidiendo $500: HF = ($2,000 × 0.80) ÷ $500 = 3.20 → resiste una caída del 68.7 % antes de liquidación.
• Regla de concentración prudente: limitar cualquier protocolo experimental a un porcentaje mínimo (≤ 5–10 % de tu asignación cripto).`}
            solutionExplanation="Traducir ratios abstractos a porcentajes concretos de caída admisible evita subestimar la volatilidad 24/7."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-13" accentColor="orange" objective="Comprendes riesgos de composición DeFi, impermanent loss y liquidaciones." />

          {/* CAP 14 */}
          <h2 id="privacidad-mica-fiscalidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 14. Privacidad, trazabilidad on-chain, regulación MiCA y fiscalidad
          </h2>
          <p>
            Uno de los malentendidos más persistentes sobre Bitcoin y Ethereum es creer que son redes anónimas. En realidad son <strong>seudónimas y completamente transparentes</strong>: cualquier persona o empresa de análisis on-chain puede consultar gratis el historial entero de una dirección, seguir agrupaciones de entradas y vincularlas con tu identidad real en el instante en que depositas o retiras en un exchange regulado con verificación de identidad (KYC). Además, la cadena es permanente: una dirección pública que compartas hoy en redes sociales expondrá tu patrimonio y movimientos futuros durante décadas.
          </p>
          <p>
            Proteger tu privacidad básica (seguridad operativa o <em>OpSec</em>) es una medida elemental de seguridad personal, no algo sospechoso: no publiques capturas de tus saldos ni vincules tu nombre real a tus direcciones de ahorro en foros públicos, utiliza direcciones nuevas para cada recepción en Bitcoin cuando tu wallet lo facilite y separa las wallets de uso profesional de tus ahorros personales. Al mismo tiempo, cumple escrupulosamente el marco legal y tributario de tu país. En la Unión Europea, el reglamento <strong>MiCA (Markets in Crypto-Assets)</strong> establece licencias armonizadas para proveedores de servicios (CASP), exigencias de reservas y transparencia en emisores de stablecoins y normas claras contra abuso de mercado.
          </p>
          <p>
            En materia fiscal, la regla que ahorra más dinero y dolores de cabeza es llevar un <strong>registro trimestral ordenado desde el día uno</strong>. En la mayoría de jurisdicciones, no solo tributa retirar dinero al banco: permutar un criptoactivo por otro (por ejemplo, cambiar ETH por USDC o por otro token), recibir recompensas de staking o pagar servicios directamente con cripto suele constituir un hecho imponible. Guardar los archivos CSV de cada plataforma y anotar fecha, precio de adquisición y comisiones te permite declarar con exactitud y evitar pagar de más por no poder acreditar tu coste de compra original.
          </p>

          <EditorialTemplateCard
            title="Registro trimestral de trazabilidad fiscal cripto e higiene de privacidad"
            category="Cumplimiento y OpSec"
            accentColor="orange"
            template={`COLUMNAS MÍNIMAS DE TU LIBRO DE OPERACIONES (exportar CSV cada trimestre)
Fecha UTC | Plataforma/Wallet | Tipo (Compra/Venta/Swap/Staking/Fee) | Activo entregado | Cantidad | Activo recibido | Cantidad | Comisión (divisa local) | Valor razonable en fecha | TxHash o ID

EJEMPLO DE ASIENTO CLARO
2026-04-15 10:22 UTC | Exchange Regul. | Compra | EUR | 500.00 | BTC | 0.006250 | 2.50 EUR | 500.00 EUR | ID-98412
2026-05-03 18:05 UTC | Wallet Operativa | Swap | ETH | 0.2500 | USDC | 750.00 | 1.80 EUR | 750.00 EUR | 0x8f3a...

CHECKLIST TRIMESTRAL DE PRIVACIDAD Y ORDEN FISCAL
[ ] Descargar y respaldar en local el CSV completo de cada exchange usado (por si alguno cierra en el futuro).
[ ] Conservar justificantes bancarios de transferencias de entrada y salida hacia exchanges.
[ ] Verificar que ninguna captura con saldos ni direcciones personales se haya compartido en redes sociales.
[ ] Confirmar con tu asesor fiscal local qué obligaciones informativas aplican (saldos en extranjero, permutas, staking).`}
            usageTip="Dedica veinte minutos al final de cada trimestre a guardar tus CSV en una carpeta ordenada por año: reconstruir cientos de operaciones años después suele resultar lento, caro e inexacto."
          />

          <MythVsEvidenceCard
            title="Posponer el registro de compras y permutas hasta la campaña de impuestos"
            mythLabel="Error frecuente"
            myth="Ejecutar cientos de intercambios repartidos entre cuatro exchanges y varias wallets sin exportar jamás el historial, confiando en descargarlo dentro de dos años."
            consequence="Si un exchange cierra, cambia su formato de API o borra históricos antiguos, pierdes la prueba del coste de adquisición y puedes acabar tributando sobre el valor íntegro de venta."
            evidenceLabel="Práctica recomendada"
            evidence="Exportar los informes CSV de cada plataforma y wallet al menos una vez por trimestre, conservar comprobantes de transferencias bancarias y consultar las reglas locales de permutas."
            explanation="La trazabilidad ordenada no solo cumple la ley; también evita bloqueos de cumplimiento bancario cuando decides convertir plusvalías a tu cuenta tradicional."
            source="Reglamento Europeo MiCA (UE 2023/1114) y guías generales de trazabilidad fiscal"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Revisa en la web de la agencia tributaria de tu país qué eventos cripto generan hecho imponible (venta a fiat, permuta entre tokens, recompensas de staking o tenencia en el extranjero).",
              "Crea hoy una carpeta local 'Fiscalidad_Cripto_2026' con subcarpetas por trimestre para archivar tus exportaciones CSV y justificantes bancarios."
            ]}
            solutionText={`Estructura de archivo recomendada:
• /Fiscalidad_Cripto_2026/Q1_CSV_Exchanges/
• /Fiscalidad_Cripto_2026/Justificantes_Transferencias_Banco/
• /Fiscalidad_Cripto_2026/Libro_Resumen_Operaciones.xlsx
Anota siempre el método contable vigente en tu país (por ejemplo FIFO) junto con tu asesor fiscal.`}
            solutionExplanation="Cumplir de forma ordenada desde el principio te ahorra recargos administrativos y problemas al liquidar fondos en el futuro."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — DeFi y Cumplimiento"
            question="¿Qué consecuencia directa tiene mantener un Health Factor muy cercano a 1.05 en un préstamo DeFi respaldado por colateral volátil?"
            options={[
              "Una caída rápida de precio puede activar liquidación automática con penalización inmediata en cualquier momento 24/7",
              "El protocolo congela los intereses durante 12 meses",
              "La transacción pasa automáticamente a una Hardware Wallet sin coste",
              "Se elimina por completo la volatilidad del colateral"
            ]}
            correctIndex={0}
            explanation="Correcto: los protocolos DeFi ejecutan liquidaciones deterministas en bloque cuando el colateral cae por debajo del umbral."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-14" accentColor="orange" objective="Llevas trazabilidad fiscal ordenada y proteges tu privacidad personal básica." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Respaldo y Continuidad</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: custodia física resistente a incendios y plan claro de contingencia familiar.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="respaldo-contingencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-orange-600 shrink-0" /> 15. Plan completo de respaldo físico de semilla y protocolo de contingencia
          </h2>
          <p>
            Cuando piensas en autocustodia con un horizonte de cinco o diez años, la principal amenaza ya no es solo un enlace de phishing: es el mundo físico y el paso del tiempo. El papel común se degrada con humedad, tinta borrosa, incendios domésticos o mudanzas apresuradas. Por eso, para montos significativos, grabar las 12 o 24 palabras BIP-39 sobre una <strong>placa de acero inoxidable</strong> resistente a temperaturas superiores a 1,000 °C y a la corrosión del agua convierte un respaldo frágil en un soporte duradero que puedes inspeccionar periódicamente sin conectarlo jamás a internet.
          </p>
          <p>
            El segundo pilar olvidado es la <strong>continuidad familiar ante un imprevisto grave</strong>. Si mañana sufres un accidente o falleces y nadie de tu entorno sabe siquiera qué dispositivos existen, en qué plataformas tienes cuentas o qué significan esas placas metálicas guardadas en una caja fuerte, ese patrimonio puede quedar perdido para siempre o acabar en manos equivocadas si tus familiares buscan ayuda en foros públicos. La solución consiste en redactar una breve <strong>guía familiar en papel sin claves</strong> que explique qué activos existen, qué Hardware Wallet utilizas y a qué asesor o persona de confianza acudir, manteniendo el respaldo físico separado de las instrucciones generales.
          </p>
          <p>
            En criptografía aplicada, la complejidad improvisada es el peor enemigo de la recuperación. Nunca inventes acertijos personales, cambios caseros del orden de las palabras ni divisiones manuales sin estándar: pasado un año puedes olvidarlos tú mismo, y para tus herederos serán imposibles de descifrar. Apóyate siempre en estándares abiertos y documentados —BIP-39 claro bien resguardado o un esquema Multisig 2-de-3 estandarizado— y revisa el estado físico de tus copias una vez al año.
          </p>

          <ProtocolCard
            title="Protocolo de respaldo físico de semilla y plan de contingencia familiar"
            subtitle="Estándar anual para proteger tus claves frente a incendios, extravíos o imprevistos personales."
            duration="60 min"
            intensity="Revisión anual"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Grabado offline en soporte resistente (acero inoxidable)",
                detail: "Transfiere tus 12 o 24 palabras BIP-39 (las 4 primeras letras ya identifican unívocamente cada palabra del diccionario) a una placa metálica ignífuga e impermeable.",
                cue: "Comprueba cada palabra dos veces y destruye cualquier borrador temporal en papel suelto."
              },
              {
                label: "Separación geográfica entre dispositivo y respaldo",
                detail: "Evita guardar la Hardware Wallet y su copia metálica en el mismo cajón o vivienda si dispones de una segunda ubicación segura de confianza (ej. caja fuerte bancaria o familiar).",
                cue: "Así un robo o incendio puntual no compromete ambos elementos simultáneamente."
              },
              {
                label: "Redacción de guía de continuidad familiar (sin claves)",
                detail: "Escribe una hoja clara indicando qué exchanges regulados y qué modelo de Hardware Wallet utilizas, dónde consultar el procedimiento oficial de recuperación y a quién NO entregar jamás la semilla.",
                cue: "Jamás incluyas las palabras BIP-39 ni el PIN en el mismo documento ni en archivos digitales."
              },
              {
                label: "Adherencia estricta a estándares abiertos",
                detail: "Usa exclusivamente BIP-39 estándar (o Multisig 2-de-3 documentado con descriptor de wallet) evitando trucos caseros de cifrado o reordenamiento de palabras.",
                cue: "Si usas passphrase adicional (palabra 25), documéntala con igual cuidado separado."
              },
              {
                label: "Auditoría física anual sin digitalizar",
                detail: "Una vez al año verifica visualmente que los precintos de tus copias siguen intactos, que el hardware enciende y que tu firmware y guía familiar están al día.",
                cue: "Nunca pruebes una semilla tecleándola en una página web ni en una app de ordenador."
              }
            ]}
            note="Comprueba si la legislación sucesoria de tu país recomienda incluir la existencia de activos digitales en tu testamento sin escribir jamás las claves dentro del documento público."
          />

          <MythVsEvidenceCard
            title="Inventar un cifrado casero o dividir las 24 palabras en dos sobres"
            mythLabel="Error frecuente"
            myth="Partir una semilla de 24 palabras en dos sobres de 12 palabras pensando que así es más seguro, o cambiar de sitio las palabras 3 y 17 'solo en mi cabeza'."
            consequence="Si se pierde uno solo de los sobres pierdes el 100 % de los fondos para siempre; si alguien roba uno, reduce drásticamente el espacio de búsqueda; y un olvido bloquea a tus herederos."
            evidenceLabel="Práctica recomendada"
            evidence="Utilizar únicamente estándares abiertos auditados: respaldo completo BIP-39 protegido físicamente o esquema Multisig 2-de-3 estandarizado con recuperación documentada."
            explanation="En seguridad criptográfica, la simplicidad estandarizada y verificada supera siempre a los esquemas ingeniosos inventados sobre la marcha."
            source="Pamela Morgan — Cryptoasset Inheritance Planning y mejores prácticas BIP-39/Multisig"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Responde con honestidad: si mañana faltaras o se dañara tu vivienda, ¿sabrían tus familiares qué plataformas o wallets existen y cómo recuperar los fondos sin caer en estafas?",
              "Redacta el esquema de tu hoja de instrucciones de continuidad (sin escribir claves ni PIN) indicando dispositivo, exchanges usados y contacto de confianza."
            ]}
            solutionText={`Contenido mínimo de una hoja de continuidad segura (sin secretos):
1. Qué activos existen y en qué plataformas reguladas o modelo de Hardware Wallet se alojan.
2. Advertencia en mayúsculas: "NINGÚN soporte técnico, abogado ni web oficial pedirá jamás teclear las 12/24 palabras en internet".
3. Ubicación física del respaldo (separado de esta hoja) y contacto de una persona técnica de plena confianza para acompañar el proceso.`}
            solutionExplanation="Planificar la continuidad transforma la autocustodia en un sistema responsable también para quienes dependen de ti."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 y 4 — Defensa y Respaldo"
            question="¿Cuál es la mejor defensa práctica frente a páginas clonadas y wallet drainers cuando interactúas con dApps Web3?"
            options={[
              "Separar una bóveda fría (sin firmas web) de una wallet operativa/burner, entrar por marcadores verificados, simular cada transacción y revocar permisos antiguos",
              "Usar únicamente el historial de transacciones recientes para copiar direcciones",
              "Firmar permisos ilimitados para ahorrar gas en operaciones futuras",
              "Guardar la frase semilla en una carpeta cifrada en la nube"
            ]}
            correctIndex={0}
            explanation="Correcto: compartimentar saldos, simular transacciones y no exponer nunca la bóveda principal neutraliza el impacto de drainers."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-15" accentColor="orange" objective="Diseñas respaldo físico resistente y protocolo claro de contingencia." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 6 Checklists y Utilidades Prácticas de Seguridad Web3
          </h2>
          <p className="text-slate-600 mb-8">
            Checklists y modelos operativos listos para copiar y aplicar antes de configurar un exchange, mover fondos a autocustodia, evaluar riesgos DeFi o firmar operaciones relevantes.
          </p>

          <EditorialTemplateCard
            title="1. Checklist de endurecimiento de cuenta en Exchange regulado"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`AUDITORÍA DE SEGURIDAD EN EXCHANGE (completar antes de depositar)
[ ] Correo electrónico exclusivo para finanzas con 2FA propio activado.
[ ] Contraseña aleatoria única (≥ 16 caracteres) almacenada en gestor cifrado.
[ ] Autenticación 2FA configurada mediante llave física FIDO2/Passkey o app TOTP.
[ ] Verificación por SMS completamente desactivada como método de acceso o recuperación.
[ ] Lista blanca (whitelist) de direcciones de retiro activada con bloqueo temporal de 24–48 h.
[ ] Código anti-phishing personalizado activado en los correos oficiales del exchange.`}
            usageTip="Revisa esta lista en cada plataforma regulada que utilices y cierra cualquier cuenta antigua que ya no necesites."
          />

          <EditorialTemplateCard
            title="2. Protocolo de verificación completa de dirección (defensa anti-poisoning)"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`COMPROBACIÓN ANTES DE ENVIAR CUALQUIER TRANSFERENCIA
1. Origen de la dirección: obtenida de tu libreta de direcciones guardada o generada en vivo por la Hardware Wallet (NUNCA copiada del historial de transacciones recientes).
2. Verificación por 3 tramos (no solo 4+4):
   • Primeros 6 caracteres: [____] coinciden exactos.
   • Bloque central (6 caracteres): [____] coinciden exactos.
   • Últimos 6 caracteres: [____] coinciden exactos.
3. Coincidencia de red: Red de salida = Red de destino (ej. Arbitrum → Arbitrum).
4. Verificación física: dirección e importe confirmados en la pantalla de la Hardware Wallet.
5. Primera vez a esa dirección: envío de prueba pequeño ($5–$15) confirmado antes del importe principal.`}
            usageTip="Si detectas cualquier diferencia de un solo carácter tras pegar en el campo de destino, detén todo inmediatamente: podrías tener un malware secuestrador del portapapeles."
          />

          <EditorialTemplateCard
            title="3. Plantilla de eficiencia de comisiones antes de retirar de exchange"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`CÁLCULO DE EFICIENCIA DE RETIRO (Fórmula: % Comisión = Comisión USD ÷ Monto a retirar USD × 100)

• Retiro pequeño: $50 con $4 de tarifa → 8.00 % perdido en comisión (Ineficiente: esperar y acumular)
• Retiro intermedio: $400 con $4 de tarifa → 1.00 % de coste (Aceptable)
• Retiro consolidado: $800 con $4 de tarifa → 0.50 % de coste (Eficiente)

UMBRAL PRÁCTICO RECOMENDADO
→ Apunta a que la comisión total de red o retiro represente ≤ 1.0 % del monto transferido.
→ En Bitcoin, evita crear UTXOs inferiores a $200–$300 si tu objetivo es ahorro a largo plazo on-chain.`}
            usageTip="Comprueba la congestión actual en mempool.space (Bitcoin) o etherscan.io/gastracker (Ethereum) antes de iniciar retiros no urgentes."
          />

          <EditorialTemplateCard
            title="4. Plantilla de arquitectura de wallets segregadas en 3 niveles"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`DISTRIBUCIÓN SEGURA POR NIVELES DE EXPOSICIÓN
1. BÓVEDA FRÍA (Vault — ~85 % de tu asignación cripto)
   • Soporte: Hardware Wallet aislada (o Multisig 2-de-3) + respaldo metálico offline.
   • Regla: 0 conexiones a dApps, 0 aprobaciones ERC-20. Solo recibe y transfiere hacia Nivel 2.

2. WALLET OPERATIVA (~13 % de tu asignación cripto)
   • Soporte: Cuenta separada (idealmente en Hardware Wallet secundaria o cuenta dedicada).
   • Regla: Solo protocolos auditados con trayectoria, simulador activo y revocación mensual de permisos.

3. WALLET BURNER (~2 % — importe mínimo desechable)
   • Soporte: Wallet independiente con semilla distinta.
   • Regla: Pruebas de apps nuevas, registros o minteos; jamás recibe fondos directos desde la Bóveda Fría.`}
            usageTip="Utiliza frases semilla completamente distintas entre tu Bóveda Fría y tu Wallet Burner para que ningún compromiso accidental cruce niveles."
          />

          <EditorialTemplateCard
            title="5. Plantilla de control de riesgo y Health Factor en DeFi"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`HOJA DE CONTROL PARA POSICIONES DEFI (antes de depositar)
• Protocolo y antigüedad en producción sin exploits: [Nombre] — [___ meses/años]
• Auditorías independientes y timelock verificados: [Sí / No]
• Exposición máxima permitida en este protocolo (≤ 10 % de tu asignación cripto): $_____

SI EXISTE PRÉSTAMO CON COLATERAL
• Valor actual del colateral: $4,000
• Umbral de liquidación del protocolo: 80 % (0.80)
• Deuda actual: $1,200
• Health Factor = ($4,000 × 0.80) ÷ $1,200 = 2.67
• Caída máxima admisible = (1 − 1 ÷ 2.67) × 100 = 62.5 %
• Nivel de alerta personal para amortizar deuda (antes de caer por debajo de): HF = 2.0`}
            usageTip="Si necesitas vigilar el precio del colateral varias veces por la noche para dormir tranquilo, el tamaño de la deuda o del apalancamiento es demasiado alto: redúcelo."
          />

          <EditorialTemplateCard
            title="6. Checklist previa a cualquier firma crítica o traspaso relevante"
            category="Nivel: Intermedio-Avanzado"
            accentColor="orange"
            template={`PROTOCOLO DE 6 COMPROBACIONES ANTES DE PULSAR CONFIRMAR
[ ] Dominio abierto exclusivamente desde marcador guardado y verificado carácter a carácter.
[ ] Red activa en la wallet idéntica a la red esperada por el destino o protocolo.
[ ] En transferencias grandes a destino nuevo: envío de prueba previo confirmado on-chain.
[ ] Simulador de transacción muestra exactamente las entradas y salidas esperadas (sin alertas rojas).
[ ] Permiso solicitado (approve/Permit) acotado al importe exacto de la operación (nunca Unlimited en sitios nuevos).
[ ] Dirección, contrato e importe verificados directamente en la pantalla física de la Hardware Wallet.`}
            usageTip="Aplica estas seis comprobaciones sin saltarte ninguna incluso cuando lleves años operando: la prisa y la rutina causan más pérdidas que la falta de conocimientos."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario Cripto y Seguridad Web3 (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="orange" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600 shrink-0" /> Preguntas Frecuentes sobre Seguridad Cripto y Web3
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Documentación técnica y prevención oficial</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://ethereum.org/en/security/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Ethereum.org Security — Seguridad en wallets y prevención de estafas <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://l2beat.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">L2BEAT — Análisis técnico de riesgos en Layer 2 y bridges <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">ESMA — Información oficial sobre el reglamento europeo MiCA <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Refuerza primero tu higiene digital básica:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/generador-contrasenas" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-orange-600 hover:bg-orange-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Generador de Contraseñas
                </Link>
                <Link href="/guias/ciberseguridad-personal" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-orange-800 bg-orange-100 hover:bg-orange-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Ciberseguridad Personal
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="cripto-web3-seguro" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Asegura Tu Base Digital y Tu Cartera Tradicional Primero
              </h2>
              <p className="text-orange-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Antes de exponerte a protocolos de alta volatilidad, domina la seguridad de tus dispositivos y cuentas personales y compara cómo construir una base indexada diversificada.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/ciberseguridad-personal" className="no-underline bg-white text-orange-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg flex items-center gap-2">
                  Ciberseguridad Personal <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/inversion-etfs-bolsa" className="no-underline bg-orange-700 text-white border border-orange-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-800 transition-all shadow-lg flex items-center gap-2">
                  Inversión en ETFs y Fondos <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
