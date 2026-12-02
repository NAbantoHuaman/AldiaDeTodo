import Link from 'next/link';
import { toolsData } from '@/lib/toolsData';
import {
  Wrench,
  Wallet,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  Clock,
  Braces,
  KeyRound,
  ArrowRight,
  Lock,
} from 'lucide-react';

export const metadata = {
  title: 'Herramientas Interactivas Gratuitas',
  description:
    'Calculadoras de finanzas personales (50/30/20, interés compuesto, fondo de emergencia, tarifa freelance), temporizador Pomodoro, formateador JSON y generador de contraseñas seguras.',
  alternates: {
    canonical: 'https://aldiadetodo.com/herramientas',
  },
  openGraph: {
    title: 'Herramientas Interactivas Gratuitas | AldiaDeTodo',
    description:
      'Utilidades web gratuitas y privadas que funcionan 100% en tu navegador: finanzas, productividad y tecnología.',
    url: 'https://aldiadetodo.com/herramientas',
    type: 'website',
  },
};

const ICON_MAP = {
  Wallet,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  Clock,
  Braces,
  KeyRound,
};

const COLOR_MAP = {
  emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
  indigo: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
  teal: 'bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white',
  amber: 'bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white',
  rose: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white',
  blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
  violet: 'bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white',
};

const GROUPS = ['Finanzas', 'Productividad', 'Tecnología'];

export default function HerramientasIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Herramientas Interactivas Gratuitas — AldiaDeTodo',
    description:
      'Colección de calculadoras financieras, temporizador de enfoque y utilidades de desarrollo y seguridad en español.',
    url: 'https://aldiadetodo.com/herramientas',
    isPartOf: {
      '@type': 'WebSite',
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

      {/* Hero */}
      <section className="relative py-20 bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-950 to-slate-950"></div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-400/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <Wrench className="w-3.5 h-3.5" /> 7 Utilidades Web Gratuitas
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-outfit tracking-tight mb-6">
            Herramientas <span className="text-indigo-400">Interactivas</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            Calculadoras financieras, gestión del tiempo y utilidades técnicas diseñadas para resolver problemas reales al instante, sin registros ni descargas.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-slate-400">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            Procesamiento 100% local en tu navegador
          </div>
        </div>
      </section>

      {/* Grouped Tools */}
      <section className="container mx-auto px-4 max-w-6xl py-16 space-y-16">
        {GROUPS.map((group) => {
          const items = toolsData.filter((t) => t.category === group);
          return (
            <div key={group}>
              <div className="flex items-center gap-3 mb-8">
                <span className="h-px w-8 bg-indigo-600"></span>
                <h2 className="text-2xl md:text-3xl font-black text-slate-950 font-outfit">
                  {group}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {items.map((tool) => {
                  const Icon = ICON_MAP[tool.iconName] || Wrench;
                  const colorCls = COLOR_MAP[tool.color] || COLOR_MAP.indigo;
                  return (
                    <Link
                      key={tool.slug}
                      href={`/herramientas/${tool.slug}`}
                      className="group bg-white rounded-3xl border border-slate-200 p-7 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${colorCls}`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                            Gratis
                          </span>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 font-outfit mb-3 group-hover:text-indigo-600 transition-colors">
                          {tool.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-6">
                          {tool.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-black uppercase tracking-widest text-indigo-600">
                        <span>Abrir herramienta</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
