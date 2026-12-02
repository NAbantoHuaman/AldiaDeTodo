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
import MistakeCard from '@/components/guias/MistakeCard';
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
  { term: "Wallet Drainer", definition: "Sitio malicioso de phishing que engaña al usuario para firmar permisos ocultos (`approve` / `permit`) vaciando tokens automáticamente.", example: "Clon falso de airdrop en anuncios" },
  { term: "Permiso ERC-20 (`approve`)", definition: "Autorización firmada en cadena que permite a un contrato gastar una cantidad (a veces ilimitada) de un token específico de tu dirección.", example: "Revisar y revocar permisos antiguos" },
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
    dateModified: '2026-12-02',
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
            <strong>Introducción:</strong> Técnicamente, una blockchain es una base de datos replicada y append-only donde bloques consecutivos enlazan su huella criptográfica (hash) con el bloque anterior. Es útil únicamente cuando múltiples actores que no confían entre sí necesitan verificar estado sin un árbitro central único; para casi todo lo demás, PostgreSQL es mil veces más rápido y barato.
          </p>
          <CodeBlock
            code={`// Estructura conceptual de un bloque encadenado por hash
const bloque = {
  altura: 845120,
  hashAnterior: "00000000000000000002a7b4...",
  timestamp: "2026-12-02T12:00:00Z",
  raizTransacciones: "9f82c1d4...",
  hashActual: "000000000000000000018e90..."
};
console.log("Bloque valido encadenado:", bloque.altura);`}
            language="javascript"
            title="estructura_bloque.js"
            output="Bloque valido encadenado: 845120"
          />
          <CodeBlock
            code={`// Arbol de decision honesto:
// ¿Existe una sola empresa u organismo confiable que controla el sistema? -> Usa SQL tradicional.
// ¿Se necesita verificacion publica abierta sin autoridad central unica? -> Aqui si aporta valor blockchain.`}
            language="javascript"
            title="cuando_usar_blockchain.js"
          />
          <MistakeCard
            title="Creer que cualquier proyecto mejora mágicamente solo por llevar la etiqueta Web3 o Blockchain"
            language="javascript"
            wrongCode={`// Poner datos privados o catalogos lentos on-chain cuando un backend clasico funciona mejor`}
            errorText="Asumes comisiones de red, lentitud y exposición pública innecesaria sin beneficio real."
            fixedCode={`// Evaluar primero el problema técnico y el incentivo real de descentralizacion antes de usar cadena`}
            explanation="La tecnología correcta resuelve cuellos de botella concretos; no es un adorno de marketing."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Piensa en dos casos reales: uno donde tenga sentido un registro público verificable y otro donde una base de datos clásica sea muy superior."
            ]}
            solutionCode={`// Registro abierto: liquidación internacional sin corresponsales | Base clásica: inventario interno de tienda.`}
            language="javascript"
            solutionExplanation="Separar utilidad técnica de moda te protege de proyectos vacíos."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-01" accentColor="orange" objective="Comprendes la estructura real de bloques encadenados y cuándo aporta valor." />

          {/* CAP 2 */}
          <h2 id="claves-seed-bip39" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Key className="w-8 h-8 text-orange-600 shrink-0" /> 2. Criptografía asimétrica, clave privada y frase semilla BIP-39
          </h2>
          <p>
            <strong>Introducción:</strong> Tu dirección pública es como un buzón visible al que cualquiera puede enviar; tu <strong>clave privada</strong> es la llave matemática secreta que autoriza mover fondos desde ese buzón. El estándar <strong>BIP-39</strong> codifica esa entropía aleatoria en 12 o 24 palabras fáciles de copiar a mano sin errores tipográficos.
          </p>
          <CodeBlock
            code={`// Jerarquia determinista HD Wallet (BIP-32 / BIP-39 / BIP-44):
// Entropia aleatoria (128 o 256 bits) -> 12 o 24 palabras BIP-39
//   -> Semilla maestra -> Clave privada -> Clave publica -> Direccion compartible
// OJO: La frase semilla nunca debe tocar camara, nube ni portapapeles de PC conectado.`}
            language="javascript"
            title="derivacion_bip39.js"
          />
          <CodeBlock
            code={`// Seguridad numerica: 2^128 combinaciones posibles (12 palabras) o 2^256 (24 palabras)
// Nadie "adivina" tu seed por fuerza bruta; el 99.9% de robos ocurren por phishing o copias digitales filtradas.`}
            language="javascript"
            title="entropia_y_vector_robo.js"
          />
          <MistakeCard
            title="Hacer captura de pantalla, foto o guardar las 12/24 palabras en Notas, Google Drive o WhatsApp"
            language="bash"
            wrongCode={`# Subir 'seed_backup.txt' a correo o nube sincronizada del movil`}
            errorText="Cualquier malware infostealer o acceso indebido a tu cuenta de correo vacía la wallet en segundos."
            fixedCode={`# Escribir en papel de calidad o grabar en metal offline; jamas digitalizar ni fotografiar`}
            explanation="Una frase semilla creada offline que jamás tocó internet reduce drásticamente el riesgo de robo remoto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Verifica hoy dónde tendrías anotada una recuperación crítica y asegúrate de que ninguna contraseña maestra o semilla viva en fotos de galería."
            ]}
            solutionCode={`// Audita galería de móvil y nube para eliminar fotos de códigos de respaldo antiguos o contraseñas.`}
            language="javascript"
            solutionExplanation="Limpiar copias digitales olvidadas cierra el vector de fuga más común."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-02" accentColor="orange" objective="Entiendes cómo derivan las direcciones BIP-39 y por qué la semilla debe mantenerse offline." />

          {/* CAP 3 */}
          <h2 id="consenso-pow-pos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600 shrink-0" /> 3. Consenso PoW frente a PoS: cómo se aseguran las redes sin banco central
          </h2>
          <p>
            <strong>Introducción:</strong> Si no existe servidor maestro, miles de nodos deben ponerse de acuerdo en qué transacciones ocurrieron primero evitando el doble gasto. <strong>Proof of Work (PoW)</strong> exige coste energético físico y <strong>Proof of Stake (PoS)</strong> exige colateral económico bloqueado sujeto a penalización (slashing).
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

          <CodeBlock
            code={`// Concepto clave de finalidad de bloque:
// En PoW esperar 3-6 confirmaciones reduce casi a cero el riesgo de reorganizacion en montos altos.
// En Ethereum PoS, un bloque alcanza finalidad economica determinista en ~13 minutos (2 epochs).`}
            language="javascript"
            title="finalidad_confirmaciones.js"
          />
          <MistakeCard
            title="Dar por recibido e irreversible un pago grande con cero confirmaciones en redes sujetas a reorganización"
            language="javascript"
            wrongCode={`// Entregar bien o servicio al ver tx en mempool antes de incluirse y confirmarse`}
            errorText="Una transacción no confirmada aún puede reemplazarse mediante comisión mayor (RBF) o descartarse."
            fixedCode={`// Esperar confirmaciones suficientes segun el importe de la operacion y la red`}
            explanation="Respetar confirmaciones evita fraudes simples por reemplazo en mempool."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Identifica cuántas confirmaciones estándar suelen exigir servicios serios para depósitos en Bitcoin frente a Ethereum."
            ]}
            solutionCode={`// Referencia habitual: 1–3 confirmaciones en Bitcoin según cuantía; finalidad (~32–64 slots) en Ethereum.`}
            language="javascript"
            solutionExplanation="Conocer los tiempos de confirmación evita pánico si un envío tarda 10–15 minutos."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-03" accentColor="orange" objective="Distingues seguridad física PoW frente a slashing PoS y confirmaciones reales." />

          {/* CAP 4 */}
          <h2 id="bitcoin-utxo-lightning" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Bitcoin className="w-8 h-8 text-orange-600 shrink-0" /> 4. Bitcoin, modelo UTXO y canales rápidos como Lightning Network
          </h2>
          <p>
            <strong>Introducción:</strong> Bitcoin no guarda un simple "saldo único" como una cuenta corriente; funciona mediante <strong>UTXOs</strong> (salidas no gastadas parecidas a monedas o billetes individuales recibidos). Entender esto evita acumular cientos de micro-depósitos carísimos de mover cuando suban las comisiones de red.
          </p>
          <CodeBlock
            code={`// Simulacion del modelo UTXO al gastar un "billete" digital de 0.50 BTC:
const utxoEntrada = 0.50;
const pagoComercio = 0.12;
const feeMinero = 0.0001;
const cambioHaciaTuPropiaChangeAddress = Number((utxoEntrada - pagoComercio - feeMinero).toFixed(4));
console.log({ pagoComercio, cambioHaciaTuPropiaChangeAddress });`}
            language="javascript"
            title="modelo_utxo_cambio.js"
            output="{ pagoComercio: 0.12, cambioHaciaTuPropiaChangeAddress: 0.3799 }"
          />
          <CodeBlock
            code={`// Por que importa el tamano de UTXOs cuando hay congestion:
// 20 envios diminutos de $5 ocupan ~20x mas bytes al consolidarlos que 1 solo UTXO de $100.
// Lightning Network resuelve micropagos rapidos fuera de la capa base liquidando en canales.`}
            language="javascript"
            title="consolidacion_utxo_y_lightning.js"
          />
          <MistakeCard
            title="Enviar decenas de micro-compras de $5 directo a tu cold wallet sin consolidar cuando las comisiones están bajas"
            language="bash"
            wrongCode={`# Acumular 100 UTXOs diminutos de $8 cada uno en cadena principal`}
            errorText="Si la red se congestiona a 80 sat/vB, gastar cada micro-UTXO puede costar más en fee que el propio valor del UTXO."
            fixedCode={`# Retirar montos consolidados razonables o consolidar UTXOs propios en momentos de comision minima`}
            explanation="La gestión consciente de UTXOs ahorra comisiones importantes en momentos de alta demanda."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Explica con tus palabras por qué al pagar parte de un UTXO grande, la wallet envía el sobrante a una dirección de cambio tuya."
            ]}
            solutionCode={`// Igual que pagar con un billete de $50 algo de $12 y recibir $38 de cambio en otra ranura de tu cartera.`}
            language="javascript"
            solutionExplanation="Comprender las direcciones de cambio evita sustos al leer exploradores de Bitcoin."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-04" accentColor="orange" objective="Comprendes UTXOs, direcciones de cambio y cuándo usar capas rápidas como Lightning." />

          {/* CAP 5 */}
          <h2 id="ethereum-evm-contratos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 5. Ethereum, gas, EVM y qué ejecuta exactamente un Smart Contract
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia del modelo UTXO, Ethereum usa un modelo de <strong>cuentas y estado global</strong> ejecutado por la <strong>EVM (Ethereum Virtual Machine)</strong>. Un smart contract es código público con dirección propia que solo hace lo que su programación dicta —incluidos posibles errores o puertas traseras si los tuviera.
          </p>
          <CodeBlock
            code={`// Calculo real del coste de transaccion (Fee en EIP-1559):
const gasUsado = 65000;          // Transferencia tipica de token ERC-20
const baseFeeGwei = 12;
const priorityFeeGwei = 1.5;
const totalEthFee = (gasUsado * (baseFeeGwei + priorityFeeGwei)) / 1e9;
console.log("Coste estimado en ETH:", totalEthFee.toFixed(6));`}
            language="javascript"
            title="calculo_gas_evm.js"
            output="Coste estimado en ETH: 0.000877"
          />
          <CodeBlock
            code={`// Qué significa realmente "Smart Contract":
// - No es "inteligente" ni legalmente vinculante por si solo: es codigo inmutable (o actualizable via proxy).
// - Si un contrato tiene permisos de administrador (owner) sin timelock, el creador podria cambiar reglas.`}
            language="javascript"
            title="realidad_smart_contracts.js"
          />
          <MistakeCard
            title="Asumir que si un protocolo es 'descentralizado y open-source' significa que es seguro y libre de bugs"
            language="javascript"
            wrongCode={`// Depositar fondos en un protocolo lanzado ayer sin auditorias ni historial de tiempo`}
            errorText="Incluso código abierto puede tener errores lógicos de reentrancy, oráculos manipulables o claves de admin centralizadas."
            fixedCode={`// Verificar madurez temporal ("Lindy effect"), multiples auditorias independientes y controles de gobernanza`}
            explanation="El tiempo real en producción con dinero real (battle-tested) es un indicador clave de resiliencia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Calcula el coste en dólares de una operación compleja (ej. 220,000 unidades de gas) con un Base Fee de 25 Gwei suponiendo ETH a $3,000."
            ]}
            solutionCode={`// 220,000 * 25e-9 ETH = 0.0055 ETH -> x $3,000 = $16.50 en L1 (frente a centavos en un Rollup L2).`}
            language="javascript"
            solutionExplanation="Calcular gas antes evita quedar atrapado con tokens sin ETH suficiente para moverlos."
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
            <strong>Introducción:</strong> Ningún método tiene cero riesgo; cambias el tipo de riesgo que asumes. Un exchange asume seguridad técnica pero introduce riesgo de contraparte (insolvencia o bloqueo). La autocustodia elimina el tercero pero traslada el 100 % del riesgo de respaldo físico y phishing hacia ti.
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

          <CodeBlock
            code={`// Regla gradual por aprendizaje y cuantia:
// Fase 1 (aprendizaje < $500): Exchange regulado con 2FA App/Passkey (NO SMS) mientras practicas envios de prueba.
// Fase 2 (ahorro medio/largo): Transferir a Hardware Wallet propia verificando primero envio minimo de prueba ($10).`}
            language="javascript"
            title="transicion_custodia_segura.js"
          />
          <MistakeCard
            title="Usar autenticación por SMS en tu cuenta de exchange y misma contraseña que otros sitios"
            language="bash"
            wrongCode={`# Cuenta exchange con 2FA via SMS + password reutilizado sin whitelist de retiro`}
            errorText="Un ataque de SIM swapping intercepta el SMS en minutos y vacía tus activos."
            fixedCode={`# 2FA mediante llave física FIDO2/Passkey o app TOTP + contraseña única de gestor + whitelist de retiros`}
            explanation="Activar la lista blanca de retiros con espera de 24–48 horas frena casi cualquier robo de sesión."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Si usas alguna plataforma cripto regulada, verifica hoy que tenga desactivado el SMS como método 2FA principal y activado Passkey o TOTP."
            ]}
            solutionCode={`// Usa un correo dedicado exclusivamente para finanzas y gestor de contraseñas cifrado.`}
            language="javascript"
            solutionExplanation="Aislar el acceso de la plataforma reduce la superficie de ataque frente a filtraciones."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-06" accentColor="orange" objective="Evalúas riesgos reales entre custodia delegada y autocustodia personal." />

          {/* CAP 7 */}
          <h2 id="hardware-wallets-multisig" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 7. Hardware Wallets, entornos aislados y esquemas Multifirma (Multisig)
          </h2>
          <p>
            <strong>Introducción:</strong> Una extensión del navegador en tu ordenador de uso diario comparte espacio con descargas, cookies y extensiones terceras. Una <strong>Hardware Wallet</strong> guarda la clave privada dentro de un chip aislado y te obliga a confirmar manualmente en su pantallita física la dirección y el importe exacto antes de firmar.
          </p>
          <CodeBlock
            code={`// Reglas de compra y configuracion de Hardware Wallet:
const compraSegura = [
  "Comprar UNICAMENTE al fabricante oficial (nunca segunda mano ni marketplace dudoso)",
  "Verificar sello intacto y generar seed nueva en el dispositivo (jamas pre-escrita en tarjeta)",
  "Comprobar los primeros/ultimos caracteres de direccion en la pantalla fisica del dispositivo",
  "Hacer prueba real de envio pequeno ($5) -> borrar wallet -> restaurar seed de practica antes de meter fondos"
];
console.log("Pasos validacion inicial:", compraSegura.length);`}
            language="javascript"
            title="checklist_hardware_wallet.js"
            output="Pasos validacion inicial: 4"
          />
          <CodeBlock
            code={`// Que resuelve un esquema Multisig (ej. 2 de 3 con Safe o Bitcoin Miniscript):
// 3 llaves separadas geograficamente -> necesitas 2 para gastar, 1 perdida no bloquea fondos, 1 robada no roba fondos.`}
            language="javascript"
            title="arquitectura_multisig_2de3.js"
          />
          <MistakeCard
            title="Comprar una Hardware Wallet barata de segunda mano o usar una lista de palabras que ya venía impresa en la caja"
            language="bash"
            wrongCode={`# Abrir la caja y ver "Estas son tus 24 palabras listas para usar" en un cartón rascable`}
            errorText="Es una estafa conocida: el vendedor ya conoce esa semilla y esperará a que deposites para vaciarla."
            fixedCode={`# Toda semilla legitima la genera aleatoriamente el propio dispositivo ante tus ojos en el arranque`}
            explanation="Si la semilla ya venía escrita de antemano, ese dispositivo está comprometido de origen."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Simula mentalmente o con una wallet vacía de prueba ($0) el proceso completo de restaurar una semilla de 12 palabras para comprobar que no cometes errores."
            ]}
            solutionCode={`// Practicar la recuperación en vacío te da seguridad real antes de depender de tu respaldo.`}
            language="javascript"
            solutionExplanation="Una copia de seguridad que nunca verificaste puede contener una palabra ilegible o mal anotada."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-07" accentColor="orange" objective="Aplicas custodia aislada con verificación física y comprendes esquemas Multisig." />

          {/* CAP 8 */}
          <h2 id="layer2-rollups-bridges" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 8. Layer 2, Rollups y por qué los puentes (bridges) son puntos críticos
          </h2>
          <p>
            <strong>Introducción:</strong> Para escalar Ethereum sin perder seguridad nacieron los <strong>Rollups L2</strong> (Optimistic y ZK-Rollups), que cobran céntimos por transacción. Mover activos entre cadenas distintas mediante <strong>bridges</strong> externos introduce riesgo adicional de smart contract: si el puente sufre un exploit, el respaldo de los tokens envueltos puede perder valor.
          </p>
          <CodeBlock
            code={`// Comparativa coste de transferencia tipica (ilustrativa):
const fees = { ethereumL1: "$3.50 - $25+", rollupL2: "$0.01 - $0.15" };
// Recomendacion operativa: si necesitas entrar a una L2 reconocida (Arbitrum/Optimism/Base),
// muchas veces es mas seguro y barato retirar nativamente a esa L2 desde un exchange grande o usar puente oficial canonico.`}
            language="javascript"
            title="l2_y_puentes_seguros.js"
          />
          <CodeBlock
            code={`// Alerta al cambiar de red en una dApp:
// Verifica SIEMPRE arriba en tu wallet: Red activa + Token nativo para gas (sin ETH en Arbitrum no podras mover tus USDC).`}
            language="javascript"
            title="gas_nativo_en_l2.js"
          />
          <MistakeCard
            title="Enviar fondos desde una L2 directo a una dirección de depósito de exchange que solo admite Ethereum L1"
            language="bash"
            wrongCode={`# Retirar o depositar USDC por red Base hacia una direccion que solo escucha red Ethereum L1`}
            errorText="Tu depósito no acredita automáticamente y muchos exchanges cobran comisiones altas o no recuperan redes no soportadas."
            fixedCode={`# Cotejar 1 a 1 que la Red de Salida coincide exactamente con la Red de Entrada antes de confirmar`}
            explanation="La regla de oro en transferencias es: misma red origen y destino + envío de prueba si es la primera vez."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Consulta en L2Beat o documentación oficial la diferencia entre un puente oficial canónico de Rollup y un puente multi-cadena externo."
            ]}
            solutionCode={`// L2Beat documenta explícitamente madurez (Stages 0, 1, 2) y vectores de confianza de cada Rollup.`}
            language="javascript"
            solutionExplanation="Consultar auditorías arquitectónicas públicas evita usar redes inmaduras."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-08" accentColor="orange" objective="Operas en Layer 2 verificando coincidencia exacta de red y minimizando bridges." />

          {/* CAP 9 */}
          <h2 id="stablecoins-riesgos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-orange-600 shrink-0" /> 9. Stablecoins: respaldo fiat, cripto-colateralizadas y riesgo de depeg
          </h2>
          <p>
            <strong>Introducción:</strong> Que una moneda lleve el nombre "USD" delante no significa que equivalga a efectivo asegurado en tu banco local. Evaluar quién respalda el dólar digital, dónde están las reservas y si depende de un algoritmo inestable evita quedar atrapado en colapsos de paridad.
          </p>
          <CodeBlock
            code={`// Tres categorias de stablecoins por mecanismo de respaldo:
const tiposStablecoin = [
  { tipo: "Fiat-colateralizada", respaldo: "Bonos Tesoro + caja bancaria auditada", riesgo: "Emisor / congelacion" },
  { tipo: "Cripto-sobrecolateralizada", respaldo: "Exceso de colateral on-chain (ej. >150%)", riesgo: "Bugs / liquidaciones" },
  { tipo: "Algoritmica pura", respaldo: "Sin colateral real suficiente (incentivos)", riesgo: "Espiral de muerte / depeg total" }
];
console.table(tiposStablecoin);`}
            language="javascript"
            title="categorias_stablecoins.js"
          />
          <CodeBlock
            code={`// Regla de cautela sobre rendimientos "sin riesgo" en stablecoins:
// Si alguien promete 18% anual "fijo y seguro" en dolares digitales mientras los bonos del Tesoro pagan ~4%,
// pregúntate exactamente de dónde sale el 14% extra: casi siempre proviene de riesgo oculto de crédito o incentivo efímero.`}
            language="javascript"
            title="rendimiento_sospechoso_yield.js"
          />
          <MistakeCard
            title="Tratar una stablecoin con rendimiento alto en DeFi como equivalente a una cuenta bancaria asegurada"
            language="javascript"
            wrongCode={`// Guardar el fondo de emergencia familiar entero en una stablecoin algoritmica o protocolo nuevo por un 15% APY`}
            errorText="Un depeg o hackeo del pool borra de golpe dinero que necesitabas para emergencias."
            fixedCode={`// El fondo de emergencia vital vive siempre en cuentas bancarias reguladas liquidas, nunca en tokens ni DeFi`}
            explanation="Nunca mezcles tu red de seguridad básica con tecnología experimental."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Revisa el informe mensual de atestación de reservas de una stablecoin regulada y observa qué porcentaje está en letras del Tesoro a corto plazo vs efectivo."
            ]}
            solutionCode={`// Busca siempre informes firmados por firmas auditoras externas verificables.`}
            language="javascript"
            solutionExplanation="Exigir prueba de reservas separa activos con respaldo real de promesas vacías."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-09" accentColor="orange" objective="Distingues modelos de respaldo en stablecoins y detectas riesgos de depeg." />

          {/* CAP 10 */}
          <h2 id="exploradores-onchain" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 10. Lectura de exploradores on-chain y verificación de transacciones
          </h2>
          <p>
            <strong>Introducción:</strong> Aprender a leer un explorador público (como Mempool.space o Etherscan) te da verificación independiente directa sin depender de la interfaz gráfica de ninguna app que pudiera mostrar datos cacheados o manipulados.
          </p>
          <CodeBlock
            code={`// Campos esenciales al inspeccionar un Hash de transaccion (TxHash):
const txCheck = {
  status: "Success",        // Si dice Failed o Reverted, los tokens NO se movieron aunque pagaste gas
  from: "0xTuDireccion...",
  toOrContract: "0xContratoVerificado...",
  tokenTransferred: "100.00 USDC",
  blockConfirmations: 12
};
console.log("Verificacion Tx:", txCheck.status);`}
            language="javascript"
            title="lectura_tx_explorador.js"
            output="Verificacion Tx: Success"
          />
          <CodeBlock
            code={`// Verificacion obligatoria de tokens antes de interactuar:
// Dos tokens pueden llamarse exactamente "USDT" o "PEPE"; lo unico verdadero e irrepetible es su Contract Address oficial.`}
            language="javascript"
            title="verificar_contract_address.js"
          />
          <MistakeCard
            title="Buscar un token solo por su ticker o nombre en un DEX sin validar la dirección del contrato"
            language="bash"
            wrongCode={`# Teclear nombre de proyecto nuevo en buscador del DEX y comprar el primer resultado falso`}
            errorText="Los estafadores crean clones con el mismo nombre y ticker que permiten comprar pero bloquean vender (honeypot)."
            fixedCode={`# Copiar siempre la Contract Address verificada desde la documentacion oficial del proyecto o CoinGecko/explorador`}
            explanation="En blockchain el nombre es solo texto modificable; la dirección del contrato es la identidad única."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Abre un explorador público (como etherscan.io o mempool.space) e inspecciona una transacción pública cualquiera identificando remitente, contrato, estado y fee pagado."
            ]}
            solutionCode={`// Localiza Status, Timestamp, Value, Transaction Fee y pestaña Token Transfers / Logs.`}
            language="javascript"
            solutionExplanation="Saber leer directamente la cadena te vuelve autónomo frente a errores visuales."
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
            <strong>Introducción:</strong> La enorme mayoría de robos hoy no rompen la criptografía; engañan al usuario con urgencia artificial (supuesto airdrop limitado, soporte falso por Telegram o enlaces patrocinados clonados en buscadores) para que firme autorizaciones de gasto sobre sus tokens.
          </p>
          <CodeBlock
            code={`// Firma maliciosa tipica que debes RECHAZAR siempre:
// Metodo: approve(spender = 0xDesconocido, amount = 115792089237316195423570985008687907853269984665640564039457584007913129639935)
// O firma off-chain EIP-712 Permit / setApprovalForAll en sitio desconocido.
console.log("Si dice UNLIMITED / MAX_UINT en sitio no verificado -> CANCELAR INMEDIATAMENTE");`}
            language="javascript"
            title="anatomia_approve_ilimitado.js"
          />
          <CodeBlock
            code={`// Otros 3 fraudes frecuentes en Web3:
// 1. Address Poisoning: atacantes mandan $0 desde direccion con mismos primeros/ultimos 4 chars para que la copies del historial.
// 2. Falso soporte tecnico en Discord/Telegram pidiendo "validar wallet conectando seed".
// 3. Anuncios pagados en Google imitando dominios reales (ej. cambio de una letra homografica).`}
            language="javascript"
            title="vectores_fraude_comunes.js"
          />
          <MistakeCard
            title="Copiar direcciones del historial de transacciones mirando solo los primeros 4 y últimos 4 caracteres"
            language="bash"
            wrongCode={`# Copiar "0x7aB9...f31E" desde historial sin verificar los caracteres centrales`}
            errorText="Por address poisoning un atacante genera una dirección visualmente parecida en los extremos para interceptar tu próximo envío."
            fixedCode={`# Guardar direcciones propias de confianza en la libreta de direcciones / verificar minimo 8+ caracteres en medio y extremos`}
            explanation="Nunca reutilices ciegamente destinos desde la lista reciente de transacciones entrantes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Guarda en marcadores oficiales del navegador los dominios reales de tus herramientas o exchanges habituales para nunca entrar desde anuncios de buscador."
            ]}
            solutionCode={`// Verifica el candado y exactamente letra por letra cada carácter del dominio guardado en favoritos.`}
            language="javascript"
            solutionExplanation="Los marcadores verificados eliminan prácticamente todo phishing por dominios clonados."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-11" accentColor="orange" objective="Identificas permisos ilimitados, address poisoning y clonación de sitios." />

          {/* CAP 12 */}
          <h2 id="segregacion-revocacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 12. Higiene de firmas: simuladores, revocación y segregación de wallets
          </h2>
          <p>
            <strong>Introducción:</strong> Nunca conectes tu bóveda principal de ahorros a sitios web externos, minteos ni pruebas experimentales. Usar arquitectura de <strong>segregación en 3 niveles</strong> (Bóveda fría sin firmas web, Wallet operativa conocida, Burner con cambio mínimo) limita cualquier incidente al importe acotado en el nivel externo.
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

          <CodeBlock
            code={`// Rutina mensual de higiene de permisos:
// 1. Conectar Wallet Operativa (nunca la Boveda) a herramienta verificada tipo Revoke.cash.
// 2. Revocar permisos ERC-20 antiguos que ya no usas o tengan monto ilimitado.
// 3. Al firmar nuevas operaciones, aprobar SOLO el monto exacto necesario (no Unlimited).`}
            language="javascript"
            title="higiene_aprobaciones.js"
          />
          <MistakeCard
            title="Firmar transacciones cuyo detalle el simulador muestra en rojo o dice 'Balance changes: -All Tokens'"
            language="bash"
            wrongCode={`# Pulsar "Confirmar" por inercia sin leer la simulacion previa de cambio de saldo`}
            errorText="Muchas wallets modernas y extensiones como Pocket Universe / Rabby simulan el resultado exacto antes de firmar; ignorar la alerta vacía la wallet."
            fixedCode={`# Si no comprendes con total claridad qué entra y qué sale en la simulación, rechaza la firma`}
            explanation="Ante cualquier duda al firmar, rechazar no cuesta nada; firmar sí cuesta todo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si utilizas una wallet EVM, diseña hoy la separación clara entre una dirección exclusiva de bóveda limpia y otra para interacciones."
            ]}
            solutionCode={`// Nunca firmes mensajes arbitrarios ni aprobaciones desde tu dirección principal de ahorro.`}
            language="javascript"
            solutionExplanation="La compartimentación contiene daños igual que los mamparos estancos de un barco."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-12" accentColor="orange" objective="Aislas riesgos con wallets segregadas, simuladores y revocación periódica." />

          {/* CAP 13 */}
          <h2 id="riesgos-defi" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600 shrink-0" /> 13. Riesgos técnicos y financieros en DeFi: bugs, impermanent loss y liquidaciones
          </h2>
          <p>
            <strong>Introducción:</strong> Las finanzas descentralizadas (DeFi) eliminan intermediarios humanos mediante código automatizado, pero suman riesgo técnico apilado: si un protocolo depende de otros dos contratos y un oráculo de precios, hereda la vulnerabilidad del eslabón más débil.
          </p>
          <CodeBlock
            code={`// Calculo rapido de Impermanent Loss (sin comisiones) ante variacion de precio en pool 50/50:
function impermanentLoss(ratioPrecio) {
  const il = (2 * Math.sqrt(ratioPrecio)) / (1 + ratioPrecio) - 1;
  return (il * 100).toFixed(2) + "%";
}
console.log("Si un token x2:", impermanentLoss(2), "| Si sube x4:", impermanentLoss(4));`}
            language="javascript"
            title="impermanent_loss_amm.js"
            output="Si un token x2: -5.72% | Si sube x4: -20.00%"
          />
          <MistakeCard
            title="Tomar préstamos DeFi apalancados con Health Factor ajustado cerca de 1.1"
            language="javascript"
            wrongCode={`// Colateralizar $1,000 volatil para pedir $750 prestados -> una mecha nocturna del -25% te liquida`}
            errorText="La liquidación automática cobra penalización inmediata del 5–10 % en el peor momento del mercado."
            fixedCode={`// Evitar apalancamiento con activos volátiles o mantener colateralización ultraconservadora + alertas`}
            explanation="El apalancamiento en mercados 24/7 sin pausas ni horario bancario liquida en segundos mientras duermes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Calcula el Health Factor si depositas $2,000 en colateral con umbral de liquidación del 80 % y pides $1,000 frente a pedir $500."
            ]}
            solutionCode={`// Con $1,000: (2000*0.80)/1000 = 1.60 (cae 37.5% y liquidan). Con $500: 3.20 (resiste caida 68%).`}
            language="javascript"
            solutionExplanation="Ver los umbrales numéricos antes de operar evita liquidaciones sorpresa."
          />
          <ChapterCompleteButton guideSlug="cripto-web3-seguro" chapterId="cri-13" accentColor="orange" objective="Comprendes riesgos de composición DeFi, impermanent loss y liquidaciones." />

          {/* CAP 14 */}
          <h2 id="privacidad-mica-fiscalidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 14. Privacidad, trazabilidad on-chain, regulación MiCA y fiscalidad
          </h2>
          <p>
            <strong>Introducción:</strong> El libro contable público es permanente: una transacción enviada hoy seguirá visible dentro de veinte años. Al mismo tiempo, marcos regulatorios como <strong>MiCA</strong> en Europa aumentan las exigencias sobre custodia, stablecoins y cruce fiscal de operaciones.
          </p>
          <CodeBlock
            code={`// Buenas practicas de privacidad prudente y orden fiscal desde el dia 1:
// 1. No compartir capturas de tu saldo ni direccion publica vinculada a tu nombre en redes sociales.
// 2. Registrar fecha, activo, coste de adquisicion, comision y valor en divisa local en cada movimiento.
// 3. No mezclar cuentas personales cotidianas con billeteras de trabajo o terceros.`}
            language="javascript"
            title="registro_fiscal_y_privacidad.js"
          />
          <MistakeCard
            title="No llevar registro histórico de compras y permutas hasta que llega la fecha de impuestos"
            language="bash"
            wrongCode={`# 400 swaps distribuidos en 4 exchanges (dos ya cerrados) sin guardar exportaciones CSV`}
            errorText="Reconstruir precios de adquisición años después se vuelve muy costoso o inexacto frente a hacienda."
            fixedCode={`# Exportar CSV de cada exchange y wallet al menos una vez por trimestre y respaldarlo en local`}
            explanation="Conservar tu historial completo te evita pagar impuestos de más por no poder justificar el coste de compra."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa la normativa tributaria de tu país respecto a ganancias patrimoniales y permutas entre criptoactivos."
            ]}
            solutionCode={`// Anota qué operaciones generan hecho imponible en tu jurisdicción y guarda sus comprobantes CSV.`}
            language="javascript"
            solutionExplanation="Cumplir en orden evita recargos y bloqueos bancarios al liquidar en el futuro."
          />
          <CodeBlock
            code={`// Campos minimos de tu libro de operaciones CSV para declaracion anual:
// fechaUTC | tipo (compra/venta/swap/fee) | activoSale | montoSale | activoEntra | montoEntra | feeUSD | valorFiatEnFecha`}
            language="javascript"
            title="esquema_csv_fiscal_cripto.js"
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
            <strong>Introducción:</strong> El mayor enemigo en autocustodia a 10 años no siempre es un hacker remoto; muchas veces es un incendio, humedad, mudanza o que fallezcas sin que tu familia sepa siquiera qué dispositivo existe ni cómo acceder ordenadamente sin haber dejado la semilla expuesta.
          </p>
          <CodeBlock
            code={`// Principios de respaldo fisico y herencia sin puntos unicos de fallo:
const planContinuidad = {
  soporteRespaldo: "Placa acero inoxidable grabada (resistente a fuego y agua)",
  redundanciaUbicacion: "Evitar tener dispositivo fisico y backup juntos en el mismo cajon",
  guiaFamiliarSinSeed: "Documento escrito explicando que dispositivo existe y donde pedir asesoria tecnica honesta",
  nuncaPublicar: "Ni PIN ni palabras completas junto a las instrucciones"
};
console.log(planContinuidad);`}
            language="javascript"
            title="plan_continuidad_autocustodia.js"
          />
          <MistakeCard
            title="Inventar tu propio esquema de cifrado casero o dividir las 24 palabras de forma confusa sin probarlo"
            language="bash"
            wrongCode={`# Dividir las 24 palabras en 2 sobres de 12 palabras cada uno (reduce entropia drasticamente y si pierdes 1 sobre pierdes todo)`}
            errorText="Esquemas caseros no estandarizados causan la pérdida definitiva de fondos por fallo propio o de herederos."
            fixedCode={`# Usar estandares probados y simples (ej. BIP-39 claro o Multisig 2-de-3 estandarizado documentado)`}
            explanation="En seguridad criptográfica, la simplicidad estándar auditada vence siempre a la complejidad casera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Revisa tu plan actual: si mañana faltaras o se perdiera tu ordenador, ¿quién sabría qué pasos seguir sin poner en riesgo hoy tus claves?"
            ]}
            solutionCode={`// Redacta una hoja breve de instrucciones generales (qué wallet/exchange usas) sin incluir claves directas en digital.`}
            language="javascript"
            solutionExplanation="Pensar en continuidad protege a tus seres queridos ante cualquier imprevisto."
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
            Modelos verificables en JSON y JavaScript para auditar tu custodia, validar redes, medir riesgo DeFi y proteger transacciones reales.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Checklist de endurecimiento de cuenta Exchange</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "correoExclusivoFinanzas": true,
  "passwordUnicoLargo": true,
  "twoFactorPasskeyOTOTP": true,
  "smsDesactivado": true,
  "whitelistDireccionesRetiro": true
}`}
              language="json"
              title="proyecto_1_seguridad_exchange.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Validador de coincidencia completa de dirección (anti-poisoning)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function verificarDireccionCompleta(esperada, pegada) {
  return esperada.trim().toLowerCase() === pegada.trim().toLowerCase();
}
console.log("Coincide exacta:", verificarDireccionCompleta("0xAbCd1234Ef567890", "0xabcd1234ef567890"));`}
              language="javascript"
              title="proyecto_2_verificar_direccion.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Calculadora de coste de gas EVM y umbral mínimo de retiro</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function porcentajeFee(montoUSD, feeUSD) {
  return ((feeUSD / montoUSD) * 100).toFixed(2) + "%";
}
console.log("Retiro $50 con $4 fee:", porcentajeFee(50, 4), "| Retiro $800 con $4 fee:", porcentajeFee(800, 4));`}
              language="javascript"
              title="proyecto_3_umbral_eficiencia_fee.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Arquitectura JSON de wallets segregadas en 3 niveles</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "vaultFria": { "porcentaje": 85, "conectaDApps": false, "soporte": "Hardware Wallet" },
  "operativa": { "porcentaje": 13, "conectaDApps": true, "revocaPermisos": "mensual" },
  "burner": { "porcentaje": 2, "conectaDApps": true, "uso": "pruebas nuevas" }
}`}
              language="json"
              title="proyecto_4_segregacion_wallets.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Simulador de Health Factor DeFi y distancia a liquidación</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function healthFactor(colateralUSD, umbralLiq, deudaUSD) {
  const hf = (colateralUSD * umbralLiq) / deudaUSD;
  const caidaHastaLiq = (1 - 1 / hf) * 100;
  return { hf: Number(hf.toFixed(2)), caidaAdmisiblePct: caidaHastaLiq.toFixed(1) + "%" };
}
console.log(healthFactor(4000, 0.80, 1200));`}
              language="javascript"
              title="proyecto_5_health_factor_defi.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Checklist de verificación previa a firma crítica o traspaso grande</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`{
  "dominioAbiertoDesdeMarcador": true,
  "envioPrevioDePruebaConfirmado": true,
  "redOrigenYDestinoIdenticas": true,
  "simuladorMuestraCambioEsperado": true,
  "hardwareWalletPantallaCoincide": true
}`}
              language="json"
              title="proyecto_6_protocolo_firma_segura.json"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario Cripto y Seguridad Web3 (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
