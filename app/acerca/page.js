import Link from 'next/link';
import { Compass, Eye, ShieldCheck, Users, BookOpen, CheckCircle, Newspaper, TrendingUp, Wrench } from 'lucide-react';

export const metadata = {
  title: "Sobre Nosotros",
  description: "Conoce al creador detrás de AldiaDeTodo, nuestra misión, enfoque editorial y herramientas prácticas gratuitas en español sobre finanzas, productividad, tecnología y bienestar.",
  alternates: {
    canonical: 'https://aldiadetodo.com/acerca',
  },
  openGraph: {
    title: "Sobre Nosotros | AldiaDeTodo",
    description: "Conoce el proyecto AldiaDeTodo, nuestra metodología y nuestras herramientas interactivas gratuitas.",
    url: "https://aldiadetodo.com/acerca",
    type: "website",
  },
};

export default function AcercaPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl font-inter">

      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Newspaper className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 font-outfit tracking-tight">Sobre AldiaDeTodo</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Un espacio digital independiente en español dedicado a reunir guías prácticas, análisis claros y herramientas interactivas gratuitas para tu vida diaria y profesional.
        </p>
      </div>

      {/* Mission, Vision, Values Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="relative p-8 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-indigo-600"></div>
          <Compass className="w-8 h-8 text-indigo-600 mb-5 mx-auto" strokeWidth={1.5} />
          <h3 className="font-bold text-xl mb-3 text-gray-900">Nuestra Misión</h3>
          <p className="text-gray-600 leading-relaxed">
            Acercar conocimientos útiles sobre finanzas personales, productividad, tecnología y bienestar a través de guías estructuradas y calculadoras gratuitas en español.
          </p>
        </div>
        <div className="relative p-8 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-amber-500"></div>
          <Eye className="w-8 h-8 text-amber-500 mb-5 mx-auto" strokeWidth={1.5} />
          <h3 className="font-bold text-xl mb-3 text-gray-900">Nuestra Visión</h3>
          <p className="text-gray-600 leading-relaxed">
            Construir una biblioteca práctica de referencia en habla hispana que combine explicaciones claras con herramientas web que cualquiera pueda usar sin registros ni pagos.
          </p>
        </div>
        <div className="relative p-8 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
          <ShieldCheck className="w-8 h-8 text-emerald-500 mb-5 mx-auto" strokeWidth={1.5} />
          <h3 className="font-bold text-xl mb-3 text-gray-900">Nuestros Valores</h3>
          <p className="text-gray-600 leading-relaxed">
            Claridad, transparencia y utilidad práctica. Evitamos el sensacionalismo y respaldamos cada guía con documentación oficial o referencias verificables.
          </p>
        </div>
      </div>

      {/* What we do */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 mb-16">
        <h2 className="text-3xl font-black text-gray-900 mb-6 font-outfit">¿Qué encontrarás en AldiaDeTodo?</h2>
        <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
          <p>
            <strong>AldiaDeTodo</strong> nació con una idea sencilla: reunir en un solo lugar recursos prácticos en español que normalmente están dispersos en documentación técnica en inglés, libros largos o herramientas de pago.
          </p>
          <p>
            Cubrimos cuatro áreas principales: <strong>finanzas personales</strong>, <strong>productividad y desarrollo profesional</strong>, <strong>tecnología y programación</strong>, y <strong>bienestar integral</strong>. Además de guías y artículos, ofrecemos <Link href="/herramientas" className="text-indigo-600 font-semibold hover:underline">herramientas interactivas gratuitas</Link> (calculadoras financieras, temporizador de enfoque y utilidades técnicas) que funcionan directamente en tu navegador.
          </p>
        </div>
      </div>

      {/* Author / Creator */}
      <div className="bg-slate-50 rounded-2xl border border-gray-200 p-8 md:p-12 mb-16">
        <div className="flex items-center gap-3 mb-8">
          <Users className="w-7 h-7 text-indigo-600" />
          <h2 className="text-3xl font-black text-gray-900 font-outfit">Quién Está Detrás</h2>
        </div>
        <div className="flex flex-col md:flex-row items-start gap-8">
          <div className="w-24 h-24 bg-indigo-600 rounded-3xl flex items-center justify-center text-white text-3xl font-black flex-shrink-0 shadow-lg shadow-indigo-200">
            NA
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Néstor Abanto Huamán</h3>
            <p className="text-sm text-indigo-600 font-bold mb-4">Creador, Desarrollador y Editor</p>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Soy el creador y desarrollador detrás de AldiaDeTodo. Diseño las herramientas web del sitio y coordino la investigación, redacción y revisión de cada guía y artículo para asegurar que el contenido sea claro, honesto y aplicable en la vida real.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Puedes seguir el proyecto en <a href="https://www.instagram.com/aldiadetodos/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 font-medium">Instagram</a>, <a href="https://x.com/AldiaDeTodos" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 font-medium">X (Twitter)</a> o escribirme directamente desde la <Link href="/contacto" className="text-indigo-600 hover:text-indigo-800 font-medium">página de contacto</Link>.
            </p>
          </div>
        </div>
      </div>

      {/* Editorial Methodology */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 mb-16">
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="w-7 h-7 text-indigo-600" />
          <h2 className="text-3xl font-black text-gray-900 font-outfit">Cómo Trabajamos</h2>
        </div>
        <p className="text-gray-700 text-lg leading-relaxed mb-8">
          Cada publicación y herramienta sigue un proceso de curación enfocado en la precisión y la utilidad para el lector:
        </p>
        <div className="space-y-4">
          {[
            { step: "1", title: "Contrastación de Fuentes", desc: "Nos apoyamos en documentación técnica oficial (como Python, React, PostgreSQL u OWASP), organismos públicos y literatura especializada, citando las referencias al final de cada guía." },
            { step: "2", title: "Enfoque Práctico y Ejemplos Reales", desc: "Evitamos el relleno teórico: incluimos ejemplos numéricos, listas de verificación, fragmentos de código y calculadoras interactivas para pasar de la lectura a la acción." },
            { step: "3", title: "Revisión de Claridad y Lenguaje", desc: "Revisamos la estructura, encabezados y legibilidad para que cualquier guía pueda consultarse cómodamente desde móvil o escritorio." },
            { step: "4", title: "Herramientas 100% Privadas en el Navegador", desc: "Las calculadoras y utilidades técnicas procesan los datos localmente en tu dispositivo, sin almacenar tu información financiera ni tus contraseñas en servidores." },
            { step: "5", title: "Mantenimiento y Corrección Continua", desc: "Actualizamos nuestras guías y revisamos observaciones de la comunidad a través de nuestro formulario de contacto." },
          ].map(item => (
            <div key={item.step} className="flex items-start gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-black text-indigo-700">{item.step}</span>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ethical Line */}
      <div className="bg-indigo-50 rounded-2xl border border-indigo-100 p-8 md:p-12 mb-16">
        <div className="flex items-center gap-3 mb-6">
          <CheckCircle className="w-7 h-7 text-indigo-600" />
          <h2 className="text-3xl font-black text-gray-900 font-outfit">Transparencia y Responsabilidad</h2>
        </div>
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            En AldiaDeTodo mantenemos criterios claros sobre el alcance de nuestro contenido:
          </p>
          <ul className="space-y-3 list-none pl-0">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <span><strong>Carácter informativo y educativo:</strong> Los contenidos sobre finanzas, inversión, impuestos, nutrición o salud mental no sustituyen la asesoría de un médico, psicólogo, contador o asesor financiero certificado.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <span><strong>Sin clickbait:</strong> Nuestros títulos describen de forma directa el contenido real de cada página.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <span><strong>Publicidad transparente:</strong> El sitio se sostiene mediante publicidad identificada claramente como tal, sin condicionar nuestras guías ni recomendaciones.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <span><strong>Atribución de fuentes:</strong> Incluimos enlaces directos a las fuentes oficiales y documentaciones técnicas consultadas.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        <div className="text-center p-6 bg-gray-50 rounded-xl">
          <p className="text-3xl font-bold text-indigo-600">54</p>
          <p className="text-gray-600 text-sm mt-1">Guías prácticas</p>
        </div>
        <div className="text-center p-6 bg-gray-50 rounded-xl">
          <p className="text-3xl font-bold text-indigo-600">7</p>
          <p className="text-gray-600 text-sm mt-1">Herramientas gratuitas</p>
        </div>
        <div className="text-center p-6 bg-gray-50 rounded-xl">
          <p className="text-3xl font-bold text-indigo-600">50+</p>
          <p className="text-gray-600 text-sm mt-1">Artículos evergreen</p>
        </div>
        <div className="text-center p-6 bg-gray-50 rounded-xl">
          <p className="text-3xl font-bold text-indigo-600">100%</p>
          <p className="text-gray-600 text-sm mt-1">Acceso libre</p>
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 mb-16">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-7 h-7 text-indigo-600" />
          <h2 className="text-3xl font-black text-gray-900 font-outfit">Nuestra Historia</h2>
        </div>
        <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
          <p>
            AldiaDeTodo comenzó en 2026 como un proyecto personal orientado a reunir contenido educativo en español accesible para cualquier lector. Con el tiempo, evolucionó desde un blog general hacia una biblioteca estructurada de 54 guías temáticas, artículos de análisis y un conjunto de herramientas web gratuitas.
          </p>
          <p>
            A finales de 2026 realizamos una renovación completa del proyecto para eliminar contenido efímero, incorporar ejemplos de código reales, añadir fuentes verificables y lanzar nuestras calculadoras interactivas de finanzas, productividad y seguridad digital.
          </p>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="text-center bg-indigo-900 text-white p-10 rounded-2xl">
        <div className="flex justify-center mb-4">
          <Wrench className="w-8 h-8 text-indigo-300" />
        </div>
        <h2 className="text-2xl font-bold mb-3 font-outfit">¿Tienes una sugerencia o corrección?</h2>
        <p className="text-indigo-200 mb-6 max-w-lg mx-auto">
          Si detectas algún dato desactualizado o quieres proponer una nueva guía o herramienta, escríbenos y lo revisaremos.
        </p>
        <Link href="/contacto" className="inline-block bg-white text-indigo-900 font-bold px-8 py-3 rounded-lg hover:bg-indigo-100 transition">
          Contáctanos
        </Link>
      </div>

    </div>
  );
}
