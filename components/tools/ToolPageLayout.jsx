import Link from 'next/link';
import { ChevronRight, Home, BookOpen, ShieldCheck, ArrowRight, Wrench } from 'lucide-react';
import { toolsData } from '@/lib/toolsData';

export default function ToolPageLayout({
  title,
  subtitle,
  category,
  slug,
  relatedGuideSlug,
  relatedGuideLabel,
  children,
  guideContent,
}) {
  const otherTools = toolsData.filter((t) => t.slug !== slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: title,
    description: subtitle,
    url: `https://aldiadetodo.com/herramientas/${slug}`,
    applicationCategory: category === 'Finanzas' ? 'FinanceApplication' : 'UtilitiesApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AldiaDeTodo',
      url: 'https://aldiadetodo.com',
    },
  };

  return (
    <div className="min-h-screen bg-white font-inter text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-indigo-50/70 via-white to-white pt-16 pb-10 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 overflow-x-auto whitespace-nowrap"
          >
            <Link href="/" className="hover:text-indigo-600 flex items-center gap-1 transition-colors">
              <Home className="w-3 h-3" /> Inicio
            </Link>
            <ChevronRight className="w-3 h-3 opacity-30" />
            <Link href="/herramientas" className="hover:text-indigo-600 transition-colors">
              Herramientas
            </Link>
            <ChevronRight className="w-3 h-3 opacity-30" />
            <span className="text-slate-900 truncate">{title}</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-indigo-100/80 text-indigo-700 px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
            <Wrench className="w-3.5 h-3.5" /> {category} • Gratis y Privada
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-slate-950 tracking-tight font-outfit mb-4">
            {title}
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">{subtitle}</p>
        </div>
      </section>

      {/* Main Tool Area */}
      <section className="container mx-auto px-4 max-w-5xl py-10">
        {children}

        <div className="mt-6 flex items-center gap-2.5 text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-2xl px-4 py-3">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>
            <strong>Privacidad 100% local:</strong> Todos los cálculos y procesamientos se ejecutan directamente en tu navegador. Ningún dato se envía ni almacena en servidores externos.
          </span>
        </div>
      </section>

      {/* Explanatory Guide & FAQ */}
      {guideContent && (
        <section className="container mx-auto px-4 max-w-4xl py-12 border-t border-slate-100">
          <div className="prose prose-lg prose-slate max-w-none">{guideContent}</div>
        </section>
      )}

      {/* Related Guide & Other Tools */}
      <section className="container mx-auto px-4 max-w-5xl pb-20 pt-8 border-t border-slate-100">
        {relatedGuideSlug && (
          <div className="bg-slate-950 text-white rounded-3xl p-8 md:p-10 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">
                <BookOpen className="w-3.5 h-3.5" /> Profundiza en el tema
              </div>
              <h2 className="text-2xl font-black font-outfit text-white mb-1">
                {relatedGuideLabel || 'Lee la guía práctica completa'}
              </h2>
              <p className="text-sm text-slate-400 m-0">
                Aprende los fundamentos, errores comunes y estrategias paso a paso para aprovechar esta herramienta.
              </p>
            </div>
            <Link
              href={`/guias/${relatedGuideSlug}`}
              className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-slate-950 px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-400 hover:text-white transition"
            >
              Leer guía <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-slate-900 font-outfit">Otras herramientas gratuitas</h2>
            <Link href="/herramientas" className="text-xs font-black uppercase tracking-widest text-indigo-600 hover:underline">
              Ver todas →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherTools.map((t) => (
              <Link
                key={t.slug}
                href={`/herramientas/${t.slug}`}
                className="group p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition bg-white"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 block mb-2">
                  {t.category}
                </span>
                <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition mb-2 font-outfit">
                  {t.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2">{t.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
