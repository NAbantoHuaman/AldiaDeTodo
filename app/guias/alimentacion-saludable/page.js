import Link from 'next/link';
import Image from 'next/image';
import {
  Apple, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Activity, Zap,
  HelpCircle, ArrowRight, Layers, Shield, Heart, Search, Clock, Utensils
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Alimentación Saludable Práctica: Nutrición, Metabolismo y Etiquetas (2026)",
  description: "Manual completo en 18 capítulos sobre nutrición basada en evidencia: insulina y saciedad, microbiota intestinal, nutrigenómica, contaminantes y seguridad alimentaria, crononutrición, proteínas, grasas, carbohidratos, micronutrientes, hidratación, ayuno, antinutrientes, biomarcadores, eje intestino-cerebro, suplementación, etiquetas, sostenibilidad y hábitos duraderos.",
  openGraph: {
    title: "Alimentación Saludable Práctica: Nutrición, Metabolismo y Etiquetas (2026)",
    description: "Aprende a diseñar un patrón alimentario sostenible sin dietas extremas, interpretando etiquetas nutricionales y evidencia real.",
    url: "https://aldiadetodo.com/guias/alimentacion-saludable",
    type: "article",
    images: [{ url: '/images/guias/alimentacion.png' }]
  },
  alternates: { canonical: '/guias/alimentacion-saludable' },
};

export default function GuiaAlimentacion() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Alimentación Saludable Práctica: Nutrición, Metabolismo y Etiquetas (2026)',
    description: 'Guía práctica de 18 capítulos sobre alimentación saludable, macronutrientes, microbiota, crononutrición, lectura de etiquetas y hábitos sostenibles.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-26',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/alimentacion-saludable',
  };

  const chapters = [
    { id: "01", label: "Insulina, Saciedad y Hormonas", href: "#hormonas" },
    { id: "02", label: "Microbiota y Fibra Prebiótica", href: "#microbiota" },
    { id: "03", label: "Nutrigenómica sin Exageraciones", href: "#nutrigenomica" },
    { id: "04", label: "Seguridad y Exposición Química", href: "#toxicologia" },
    { id: "05", label: "Crononutrición y Horarios", href: "#crononutricion" },
    { id: "06", label: "Proteínas y Masa Muscular", href: "#proteinas" },
    { id: "07", label: "Grasas Saludables y Lípidos", href: "#grasas" },
    { id: "08", label: "Carbohidratos y Glucemia", href: "#carbohidratos" },
    { id: "09", label: "Micronutrientes Esenciales", href: "#micro" },
    { id: "10", label: "Hidratación y Electrolitos", href: "#hidratacion" },
    { id: "11", label: "Ayuno Intermitente: Criterio", href: "#ayuno" },
    { id: "12", label: "Antinutrientes y Cocción", href: "#antinutrientes" },
    { id: "13", label: "Metabolismo y Biomarcadores", href: "#metabolismo" },
    { id: "14", label: "Eje Intestino-Cerebro", href: "#cerebro" },
    { id: "15", label: "Suplementación con Respaldo", href: "#suplementacion" },
    { id: "16", label: "Lectura Real de Etiquetas", href: "#psicologia" },
    { id: "17", label: "Alimentación y Sostenibilidad", href: "#sostenibilidad" },
    { id: "18", label: "Principios para Toda la Vida", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿Hace falta eliminar por completo los carbohidratos para cuidar la salud metabólica?",
      a: "No. El problema metabólico rara vez proviene de legumbres, frutas enteras, patata cocida, avena o verduras ricas en fibra, sino del exceso habitual de azúcares líquidos, harinas muy refinadas y alimentos ultraprocesados pobres en fibra que elevan la ingesta calórica sin producir saciedad."
    },
    {
      q: "¿Cómo aplico el Plato Saludable de Harvard sin pesar cada gramo de comida?",
      a: "Divide visualmente tu plato principal en tres partes: la mitad llena de verduras y hortalizas variadas (frescas o cocinadas), un cuarto de proteína de calidad (pescado, huevo, legumbres, aves o tofu) y un cuarto de carbohidrato integral o tubérculo, acompañado de aceite de oliva virgen extra y fruta o agua."
    },
    {
      q: "¿Es obligatorio hacer ayuno intermitente para estar sano o perder grasa?",
      a: "No es obligatorio ni superior mágicamente a repartir tres comidas ordenadas con igual calidad nutricional y balance energético. Puede ser una herramienta práctica para algunas personas que prefieren comidas más saciantes en una ventana diurna fija, pero está contraindicado sin supervisión en embarazadas, menores, personas con historial de trastornos alimentarios o diabéticos medicados."
    },
    {
      q: "¿De verdad las legumbres o espinacas son peligrosas por sus antinutrientes?",
      a: "En una dieta variada, no. El remojo prolongado, el lavado, la cocción térmica y la fermentación reducen drásticamente lectinas, fitatos y oxalatos, dejando intactos los beneficios ampliamente demostrados de las legumbres en salud cardiovascular y longevidad."
    },
    {
      q: "¿Necesito comprar bebidas alcalinas o aguas estructuradas especiales?",
      a: "No existe evidencia clínica que respalde beneficios especiales del agua comercialmente llamada estructurada o alcalina frente al agua potable segura habitual; los riñones y pulmones mantienen el pH sanguíneo dentro de un rango estrecho de forma fisiológica."
    },
    {
      q: "¿Cuáles son las tres pistas rápidas en el supermercado para detectar un ultraprocesado?",
      a: "Lista extensa con más de cinco ingredientes donde aparecen aceites vegetales refinados de baja calidad, jarabes de glucosa/fructosa o varios aditivos cosméticos (colorantes, saborizantes), junto a un envase con grandes reclamos sanitarios en el frente ('fit', '0%', 'enriquecido')."
    },
    {
      q: "¿Cuándo debo acudir a un dietista-nutricionista o médico en vez de seguir guías generales?",
      a: "Siempre que existan patologías renales, diabetes, enfermedad celíaca o inflamatoria intestinal, alergias múltiples, embarazo, lactancia o cualquier relación ansiosa o restrictiva con la comida."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-green-50 to-white py-24 border-b border-green-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-green-700 hover:text-green-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-green-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-green-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-green-200 rotate-3 border-4 border-white">
              <Apple className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Alimentación <span className="text-green-600">Saludable</span>: Guía Práctica
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Heart className="w-4 h-4 text-green-500" /> Nutrición Basada en Evidencia (18 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-green-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Alimentación Saludable: Guía Práctica" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/alimentacion.png" alt="Alimentación Saludable" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Aviso informativo:</strong> Esta guía es divulgativa y educativa sobre patrones generales de alimentación saludable. No sustituye orientación médica ni pautas personalizadas de un dietista-nutricionista titulado, especialmente ante diabetes, alergias, enfermedad renal, embarazo o trastornos de la conducta alimentaria.
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-green-500 pl-8 bg-green-50 py-8 rounded-r-3xl pr-6">
            Comer bien no requiere suplementos exóticos ni prohibiciones absolutas difíciles de sostener: se apoya en alimentos mínimamente procesados, suficiente proteína y fibra, grasas saludables y horarios estables adaptados a tu cultura y presupuesto.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Cada año aparecen dietas de moda que demonizan un nutriente distinto mientras la evidencia nutricional real mantiene consensos muy estables desde hace décadas. En estos 18 capítulos completos desarmamos mitos frecuentes, explicamos cómo actúan macronutrientes, microbiota y ritmos de comida en tu energía cotidiana, y entregamos criterios claros para elegir mejor en el supermercado.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-green-400" /> Currículo de Alimentación Saludable (18 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-green-500/30">
                    <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-green-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="hormonas" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600" /> 1. Insulina, Saciedad y Regulación del Apetito
          </h2>
          <p>
            Reducir la nutrición a contar calorías aisladas ignora cómo responde el sistema endocrino a distintas matrices alimentarias. Cien kilocalorías provenientes de un refresco azucarado llegan al torrente sanguíneo rápidamente sin activar señales mecánicas de plenitud, mientras cien kilocalorías de lentejas o manzana entera exigen masticación, ralentizan el vaciado gástrico mediante fibra soluble y estimulan hormonas intestinales de saciedad (GLP-1 y PYY). La insulina no es un enemigo que deba mantenerse plano todo el día —cumple una función vital tras comer—; el objetivo saludable es mejorar la sensibilidad de tus tejidos mediante comida íntegra, músculo activo y sueño suficiente.
          </p>

          <h2 id="microbiota" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-green-600" /> 2. Microbiota Intestinal y Diversidad de Fibra Prebiótica
          </h2>
          <p>
            En el colon habitan billones de microorganismos que fermentan fibras vegetales que las enzimas humanas no digieren, produciendo ácidos grasos de cadena corta como el <strong>butirato</strong>, fuente directa de energía para las células de la mucosa intestinal y modulador del sistema inmune. Más efectivo que tomar cápsulas probióticas genéricas es alcanzar diariamente 25–38 gramos de fibra procedente de múltiples orígenes vegetales: legumbres, avena, verduras crucíferas, cebolla, ajo, semillas de lino/chía y fruta entera. Incrementa la fibra de forma gradual a lo largo de semanas para evitar molestias digestivas pasajeras.
          </p>
          <p>
            Un recurso práctico sencillo consiste en proponerte sumar treinta alimentos vegetales distintos a la semana contando especias, hierbas, legumbres, frutos secos, frutas y hortalizas: cada variedad aporta prebióticos ligeramente diferentes que sostienen un ecosistema intestinal diverso y resiliente frente a cambios estacionales.
          </p>

          <h2 id="nutrigenomica" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-green-600" /> 3. Nutrigenómica sin Exageraciones Comerciales
          </h2>
          <p>
            Es real que ciertas variantes genéticas influyen en cómo metabolizamos cafeína (<em>CYP1A2</em>), lactosa en la edad adulta o saturación de grasas específicas. Sin embargo, los tests comerciales directos al consumidor rara vez justifican cambiar los pilares universales comprobados: casi todos los seres humanos prosperan mejor priorizando verduras, frutas, legumbres, frutos secos, pescado, aceite de oliva y mínima carga de ultraprocesados, ajustando después por tolerancia digestiva individual y análisis sanguíneos clínicos.
          </p>
          <p>
            Más determinante que tus variantes genéticas aisladas es la interacción diaria con tu entorno: horarios regulares de descanso, nivel real de movimiento semanal y acceso práctico a comida fresca preparada con calma en casa.
          </p>

          <h2 id="toxicologia" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-green-600" /> 4. Seguridad Alimentaria y Reducción de Contaminantes
          </h2>
          <p>
            Sin caer en alarmismo ni miedos paralizantes, medidas cotidianas muy sencillas reducen exposición innecesaria a contaminantes ambientales: lavar bien frutas y verduras bajo el grifo antes de pelarlas o cortarlas, alternar pescados pequeños ricos en omega-3 (sardina, caballa, boquerón, salmón) para limitar acumulación de mercurio frente a grandes depredadores, evitar recalentar alimentos muy grasos o ácidos dentro de plásticos blandos rayados usando vidrio o acero, y no quemar carnes a la brasa hasta ennegrecerlas.
          </p>
          <p>
            También conviene respetar la cadena de frío al transportar alimentos frescos en verano y descongelar siempre dentro del refrigerador o en microondas justo antes de cocinar, evitando dejar piezas crudas horas enteras sobre la encimera.
          </p>

          <h2 id="crononutricion" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-green-600" /> 5. Crononutrición: Alinear Comidas con el Reloj Biológico
          </h2>
          <p>
            La sensibilidad a la insulina y la termogénesis inducida por alimentos suelen ser más favorables durante las horas diurnas activas que entrada la madrugada cuando la melatonina ya empieza a subir. Mantener horarios relativamente regulares de desayuno/almuerzo y cerrar la cena al menos dos o tres horas antes de acostarte mejora digestión, reduce reflujo nocturno y favorece un descanso mucho menos fragmentado que cenar copiosamente justo antes de dormir.
          </p>
          <p>
            Si por turnos laborales o compromisos familiares cenas tarde puntualmente, prioriza preparaciones más ligeras y digeribles (caldo, pescado blanco, tortilla de verduras o yogur natural con fruta) dejando las comidas más densas para el almuerzo del mediodía.
          </p>

          <h2 id="proteinas" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" /> 6. Proteínas: Saciedad, Reparación Tisular y Salud Ósea
          </h2>
          <p>
            Asegurar una ingesta adecuada de proteína en cada comida principal protege masa muscular, huesos y sistema inmune además de ser el macronutriente más saciante. Para adultos sedentarios el mínimo base parte alrededor de 0.8–1.0 g/kg/día, subiendo hacia 1.2–1.6+ g/kg en personas mayores o activas en entrenamiento de fuerza (salvo restricción médica específica). Combinar fuentes animales magras o lácteos fermentados con proteínas vegetales (lentejas, garbanzos, soja/tempeh, frutos secos) aporta variedad nutricional y fibra adicional.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Desayuno frecuente descuidado:</strong> pasar de pan blanco con mermelada a incorporar huevos, yogur griego natural o queso fresco evita el pico de hambre apenas dos horas después a media mañana.</li>
            <li><strong>Distribución regular:</strong> repartir 25–35 gramos de proteína en tres o cuatro tomas diarias resulta más práctico y fácil de digerir que concentrar todo en una única cena enorme.</li>
          </ul>

          <h2 id="grasas" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600" /> 7. Grasas Saludables: Membranas Celulares y Perfil Lipídico
          </h2>
          <p>
            La etapa en que todas las grasas se sustituían por azúcar en productos &quot;0% grasa&quot; quedó superada por evidencia epidemiológica sólida: las grasas saludables son indispensables para absorber vitaminas A, D, E y K y sintetizar hormonas. Prioriza monoinsaturadas (aceite de oliva virgen extra, aguacate, frutos secos) y poliinsaturadas omega-3 (pescado azul, nueces, lino), modera grasas saturadas de embutidos y mantequillas, y evita las grasas trans industriales presentes en bollería frita comercial.
          </p>
          <p>
            Vigila únicamente las cantidades al cocinar si buscas déficit energético suave: aunque el aceite de oliva virgen extra es excelente para la salud cardiovascular, cada cucharada sopera aporta alrededor de 120 kilocalorías y conviene dosificarlo con cuchara en lugar de verterlo directamente desde la botella.
          </p>

          <h2 id="carbohidratos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-green-600" /> 8. Carbohidratos Complejos, Fibra y Control Glucémico
          </h2>
          <p>
            No todos los carbohidratos actúan igual: los carbohidratos íntegros acompañados de su matriz natural de fibra —legumbres, verduras, fruta entera, arroz o pasta cocinados y enfriados para generar almidón resistente, avena integral— aportan energía sostenida para cerebro y ejercicio físico sin los picos abruptos seguidos de bajón de hambre típicos de zumos industriales, pan blanco refinado o refrescos azucarados. Un truco práctico sencillo es empezar la comida con ensalada o verdura y proteína antes del almidón principal.
          </p>
          <p>
            Caminar diez a quince minutos a ritmo tranquilo tras la comida principal ayuda además a que los músculos capten glucosa postprandial suavemente y alivia la pesadez de la tarde en trabajos sedentarios.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Macronutriente</th>
                  <th>Fuentes integrales prioritarias</th>
                  <th>Función principal en el organismo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Proteínas</td>
                  <td>Huevo, pescado, legumbres, aves, yogur natural, tofu/tempeh</td>
                  <td>Síntesis tisular, enzimas, masa muscular y saciedad</td>
                </tr>
                <tr>
                  <td>Grasas saludables</td>
                  <td>Aceite de oliva virgen extra, nueces, aguacate, pescado azul</td>
                  <td>Estructura neuronal, hormonas y absorción vitaminas A/D/E/K</td>
                </tr>
                <tr>
                  <td>Carbohidratos ricos en fibra</td>
                  <td>Verduras, frutas enteras, garbanzos, lentejas, avena, tubérculos</td>
                  <td>Energía limpia, salud intestinal y sustrato prebiótico</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="micro" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Apple className="w-8 h-8 text-green-600" /> 9. Micronutrientes Clave: Más Allá de los Números Calóricos
          </h2>
          <p>
            Una dieta puede cubrir tus calorías exactas y aun así dejarte deficitario en magnesio, potasio, folatos, hierro o vitamina D si se basa en harinas blancas y aceites refinados. Llenar el plato de varios colores naturales (hoja verde oscura, pimientos rojos, frutos rojos, legumbres y semillas) garantiza polifenoles antioxidantes y minerales cofactoriales esenciales para la producción de energía celular sin tener que depender de multivitamínicos genéricos.
          </p>
          <p>
            Presta atención particular a mujeres en edad fértil (hierro hemo o hierro vegetal acompañado de vitamina C), adultos que cocinan poca verdura (potasio y magnesio para tensión arterial saludable) y población mayor donde suele disminuir la absorción gástrica de micronutrientes clave.
          </p>
          <p>
            Cocinar habitualmente con sal yodada en cantidades moderadas, alternar verduras crucíferas y de hoja verde durante la semana y aprovechar fruta entera de temporada asegura un espectro amplio de compuestos protectores sin gastos elevados ni suplementos complejos.
          </p>

          <h2 id="hidratacion" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600" /> 10. Hidratación Práctica y Equilibrio Electrolítico
          </h2>
          <p>
            Incluso una deshidratación leve del 1–2% reduce concentración, empeora la percepción de esfuerzo y suele confundirse con hambre de media tarde. Haz del agua corriente la bebida principal del día (guiándote por la sed normal y un color de orina amarillo pálido, sin forzarte a beber litros excesivos sin sed). Tras sudoración intensa de más de una hora haciendo deporte en calor, reponer agua junto a sodio y potasio en alimentos o bebidas isotónicas adecuadas evita calambres y fatiga.
          </p>
          <p>
            Las infusiones sin azúcar y el café moderado contribuyen perfectamente a la hidratación diaria; en cambio, sustituir agua por refrescos, bebidas energéticas o alcohol suma calorías ocultas y perjudica el descanso nocturno.
          </p>

          <h2 id="ayuno" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-green-600" /> 11. Ayuno Intermitente: Herramienta Opcional, Nunca Dogma
          </h2>
          <p>
            Descansar 12 horas nocturnas entre la cena y el desayuno del día siguiente resulta natural y cómodo para casi cualquier persona sana. Ventanas más largas (14/10 o 16/8) pueden ayudar a ordenar picos de hambre nocturnos por simple estructura de horarios, pero en ensayos controlados igualados en calorías y proteínas no muestran magia superior frente a distribuir tres comidas saludables convencionales. Si saltarte el desayuno te lleva a atracones ansiosos por la tarde o afecta tu rendimiento y sueño, abandónalo sin culpas.
          </p>
          <p>
            Quienes tienen antecedentes de trastornos de la conducta alimentaria, embarazo, lactancia o diabetes tratada con insulina o ciertos fármacos hipoglucemiantes nunca deben practicar ventanas prolongadas de ayuno sin supervisión clínica directa, ya que priorizar seguridad metabólica y bienestar psicológico siempre está por encima de cualquier moda horaria.
          </p>

          <h2 id="antinutrientes" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-green-600" /> 12. Antinutrientes: Cómo la Cocina Tradicional los Neutraliza
          </h2>
          <p>
            Lectinas, fitatos y oxalatos son defensas naturales de plantas presentes en alubias crudas, cereales integrales y espinacas. El miedo viral reciente en redes ignora que la gastronomía humana lleva milenios resolviéndolo: remojar legumbres 12 horas desechando el agua y cocerlas bien inactiva las lectinas, la fermentación con masa madre degrada ácido fítico mejorando absorción mineral, y saltear o hervir acelgas/espinacas reduce oxalatos solubles sin renunciar a comer verduras ni legumbres.
          </p>
          <p>
            En el caso de las legumbres secas grandes como alubias rojas o blancas, hervir siempre vigorosamente al menos diez minutos tras el remojo —en olla tradicional o a presión— destruye por completo las lectinas activas, convirtiendo un alimento económico y muy rico en fibra y proteína vegetal en una base digestiva perfectamente segura para toda la semana.
          </p>

          <h2 id="metabolismo" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-green-600" /> 13. Salud Metabólica y Biomarcadores Sanguíneos Útiles
          </h2>
          <p>
            El peso total en la báscula cuenta apenas una parte incompleta de tu salud. Los indicadores metabólicos cotidianos que tu médico evalúa periódicamente incluyen glucosa en ayunas y hemoglobina glicosilada (HbA1c), triglicéridos, colesterol HDL y LDL/ApoB, presión arterial y perímetro abdominal en relación con tu estatura. Mejorar calidad alimentaria, sumar pasos diarios tras comer y mantener masa muscular suele reflejar mejoras claras en estas métricas en cuestión de meses.
          </p>
          <p>
            Recuerda interpretar siempre tendencias a lo largo de varios meses en consulta médica en lugar de reaccionar con dietas restrictivas ante oscilaciones normales de peso día a día provocadas por hidratación, glucógeno o sal en comidas puntuales.
          </p>

          <h2 id="cerebro" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600" /> 14. Nutrición y Eje Intestino-Cerebro en el Ánimo Diario
          </h2>
          <p>
            El intestino y el cerebro dialogan de forma continua vía nervio vago, citoquinas inmunes y metabolitos bacterianos. Ensayos clínicos como el estudio SMILES mostraron que mejorar la calidad dietética hacia un patrón mediterráneo rico en verduras, legumbres, frutos secos, pescado y aceite de oliva se asocia con mejoría complementaria en síntomas de estado de ánimo bajo frente a dietas ricas en ultraprocesados (siempre como apoyo paralelo y nunca sustituto de tratamiento psicológico o médico).
          </p>
          <p>
            Anotar sin obsesión cómo cambian energía vespertina, digestión y claridad mental al pasar dos semanas comiendo platos sencillos de comida real frente a semanas cargadas de bollería y comida rápida ayuda a percibir en primera persona el vínculo directo entre calidad alimentaria y bienestar diario.
          </p>

          <h2 id="suplementacion" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" /> 15. Suplementación Específica Frente a Comida Real
          </h2>
          <p>
            Antes de abrir frascos de suplementos, revisa primero tu base alimentaria y confirma deficiencias reales con análisis clínicos. Dos excepciones frecuentes merecen atención médica concreta: la <strong>vitamina B12</strong> resulta obligatoria mediante suplemento o alimentos fortificados en dietas veganas estrictas (y frecuente vigilar en mayores de 60 años), y la <strong>vitamina D</strong> conviene medirla y suplementarla únicamente cuando la analítica confirma déficit por baja exposición solar segura o latitudes invernales.
          </p>
          <p>
            Desconfía siempre de mezclas comerciales &quot;detox&quot; o quemadores termogénicos sin regulación clara: ni limpian órganos (para eso ya existen hígado y riñones sanos) ni reemplazan hábitos sostenibles reales.
          </p>
          <p>
            Antes de comprar cualquier bote nuevo motivado por redes sociales, consulta las bases científicas independientes sobre suplementos o pregunta en consulta médica si realmente existe interacción con medicación habitual o algún beneficio clínico demostrado para tu situación personal.
          </p>

          <h2 id="psicologia" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-green-600" /> 16. Lectura de Etiquetas y Diseño del Entorno Doméstico
          </h2>
          <p>
            La fuerza de voluntad falla a las nueve de la noche si tu despensa está llena de galletas y snacks hiperpalatables diseñados para maximizar consumo rápido. Modificar el entorno doméstico (dejar fruta lavada a la vista, comprar materia prima sencilla de un solo ingrediente y mirar primero la lista de ingredientes ordenada de mayor a menor peso) protege tus decisiones mucho mejor que luchar contra antojos cada noche.
          </p>
          <p>
            Acudir al supermercado después de comer —nunca con hambre aguda a última hora de la tarde— y seguir una lista breve cerrada evita llenar el carro de tentaciones procesadas que luego condicionan toda la semana alimentaria familiar. Si además mantienes verduras limpias listas para servir y proteínas sencillas accesibles en la balda frontal de la nevera, elegir bien entre semana exige menos esfuerzo mental que pedir comida rápida por teléfono y reduce drásticamente el desperdicio doméstico de alimentos frescos olvidados al fondo del frigorífico durante días laborables.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Reclamo frontal del envase</th>
                  <th>Qué revisar en la etiqueta trasera</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>&quot;Fuente de fibra / Integral&quot;</td>
                  <td>Comprobar que el primer ingrediente sea harina 100% integral, no harina refinada + salvado añadido</td>
                </tr>
                <tr>
                  <td>&quot;Sin azúcares añadidos / Light&quot;</td>
                  <td>Revisar si conserva grasas refinadas altas, exceso de edulcorantes o almidones modificados</td>
                </tr>
                <tr>
                  <td>&quot;Natural / Casero&quot;</td>
                  <td>Ignorar adjetivos de marketing: contar cuántos ingredientes reconocibles contiene realmente</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="sostenibilidad" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Apple className="w-8 h-8 text-green-600" /> 17. Sostenibilidad, Presupuesto Familiar y Producto Local
          </h2>
          <p>
            Comer saludable no exige alimentos importados costosos como bayas liofilizadas o aceites de moda. Huevos, sardinas en lata al natural/oliva, lentejas, garbanzos, avena, repollo, zanahorias, cebollas y frutas de temporada local ofrecen la mayor densidad nutricional por euro invertido y reducen tanto el desperdicio doméstico como el impacto ambiental de transporte y envases.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Congelado práctico sin prejuicios:</strong> verduras y frutos rojos congelados en su punto justo conservan prácticamente intactos sus micronutrientes, duran meses y evitan tirar comida fresca olvidada al fondo del cajón.</li>
          </ul>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" /> 18. Flexibilidad 85/15: Hábitos Sostenibles Toda la Vida
          </h2>
          <p>
            La dieta perfecta en papel que abandonas a la tercera semana por culpa social o agotamiento sirve mucho menos que un patrón sencillo y agradable que mantienes el 85–90% del tiempo y disfrutas sin remordimientos en celebraciones familiares el 10–15% restante. Cuidar cómo comes es una forma cotidiana de respeto por tu energía y salud futura, nunca una fuente de culpa diaria.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-green-600" /> Preguntas Frecuentes sobre Alimentación Saludable
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-green-300 rounded-full p-1 bg-white shadow-sm">
                    <ChevronLeft className="w-4 h-4 -rotate-90" />
                  </span>
                </summary>
                <p className="mt-5 text-slate-600 border-t border-slate-200 pt-5 leading-relaxed m-0 font-medium text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <section className="not-prose mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-8">
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 mb-5">
              <li><a href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Organización Mundial de la Salud (OMS) – Alimentación Sana</a></li>
              <li><a href="https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Harvard T.H. Chan School of Public Health – Healthy Eating Plate</a></li>
              <li><a href="https://medlineplus.gov/nutrition.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">MedlinePlus (NIH) – Nutrition Reference</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Planifica bloques semanales de compra y cocina sin distracciones:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador de Bloques y Cocina
              </Link>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="alimentacion-saludable" />

          <div className="bg-green-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Lleva estos hábitos a tu semana con cocina batch y fuerza
              </h2>
              <p className="text-green-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Continúa con nuestra guía práctica de cocina batch semanal, entrenamiento de fuerza y arquitectura del sueño.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-green-700 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-green-50 transition-all shadow-xl flex items-center gap-3">
                  Explorar Catálogo <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
