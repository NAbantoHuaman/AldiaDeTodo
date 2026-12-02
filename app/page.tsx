import Link from 'next/link';
import FeaturedArticle from "../components/FeaturedArticle";
import ArticleCard from "../components/ArticleCard";
import prisma from "../lib/prisma";
import { parseSpanishDate } from "../lib/dateUtils";
import { toolsData } from "../lib/toolsData";
import {
  ArrowRight,
  TrendingUp,
  Terminal,
  Heart,
  Sparkles,
  Code,
  Brain,
  Wrench,
  Wallet,
  ShieldCheck,
  Briefcase,
  Clock,
  Braces,
  KeyRound,
} from "lucide-react";

export const revalidate = 60;

export const metadata = {
  title: "AldiaDeTodo - Guías, Herramientas y Artículos en Español",
  description: "Guías prácticas, herramientas interactivas gratuitas y artículos en español sobre finanzas personales, productividad, tecnología, salud y crecimiento personal.",
  alternates: {
    canonical: "https://aldiadetodo.com",
  },
  openGraph: {
    title: "AldiaDeTodo - Guías, Herramientas y Artículos en Español",
    description: "Guías prácticas, calculadoras gratuitas y artículos sobre tecnología, finanzas personales, productividad y bienestar.",
    url: "https://aldiadetodo.com",
    siteName: "AldiaDeTodo",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AldiaDeTodo - Guías, Herramientas y Artículos en Español",
    description: "Guías prácticas, herramientas gratuitas y artículos en español.",
  },
};

const TOOL_ICONS: Record<string, typeof Wrench> = {
  Wallet,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  Clock,
  Braces,
  KeyRound,
};

interface ArticleWithCat {
  id: number;
  title: string;
  slug: string;
  date: string;
  time: string;
  image: string;
  content: string;
  isNews: boolean;
  category: { id: number; name: string; color: string };
}

export default async function Home() {
  const dbArticles = (await prisma.article.findMany({
    where: { isNews: false },
    select: {
      id: true,
      title: true,
      slug: true,
      date: true,
      time: true,
      image: true,
      content: true,
      isNews: true,
      category: true,
    },
  })) as unknown as ArticleWithCat[];

  const rawArticles = [...dbArticles].sort((a, b) => parseSpanishDate(b.date) - parseSpanishDate(a.date));

  const allStatic = rawArticles.map((a) => {
    const plain = a.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return {
      id: a.id,
      title: a.title,
      slug: a.slug,
      date: a.date,
      time: a.time,
      image: a.image,
      isNews: a.isNews,
      category: a.category.name,
      excerpt: plain.substring(0, 150) + "...",
    };
  });

  const evergreenArticles = allStatic.filter((a) => !a.isNews);
  const featuredOriginal = evergreenArticles[0];
  const latestArticles = evergreenArticles.slice(1, 4);
  const sidebarOriginals = evergreenArticles.slice(4, 12);
  const featuredTools = toolsData.slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'AldiaDeTodo',
        url: 'https://aldiadetodo.com',
      },
      {
        '@type': 'Organization',
        name: 'AldiaDeTodo',
        url: 'https://aldiadetodo.com',
        logo: 'https://aldiadetodo.com/logo.png',
        founder: {
          '@type': 'Person',
          name: 'Néstor Abanto Huamán',
        },
        sameAs: [
          'https://www.instagram.com/aldiadetodos/',
          'https://www.facebook.com/share/16z3oSet5d/',
          'https://x.com/AldiaDeTodos',
        ],
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-12 font-inter">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SEO: H1 visually subtle but present */}
      <h1 className="sr-only">AldiaDeTodo — Guías Prácticas, Herramientas Gratuitas y Artículos en Español</h1>

      {/* HERO: Featured Original Article (Full Width) */}
      <section className="mb-20 animate-in fade-in duration-1000">
        <div className="flex items-center gap-4 mb-8">
          <span className="h-px w-12 bg-indigo-600"></span>
          <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] font-inter">Edición Especial</h2>
        </div>
        {featuredOriginal && <FeaturedArticle article={featuredOriginal} />}
      </section>

      {/* HERRAMIENTAS INTERACTIVAS GRATUITAS */}
      <section className="mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Wrench className="w-4 h-4 text-indigo-600" />
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">Utilidades 100% Gratuitas</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter font-outfit">
              Herramientas Interactivas
            </h2>
          </div>
          <Link href="/herramientas" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 hover:gap-4 transition-all">
            Ver todas las herramientas <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTools.map((tool) => {
            const Icon = TOOL_ICONS[tool.iconName] || Wrench;
            return (
              <Link
                key={tool.slug}
                href={`/herramientas/${tool.slug}`}
                className="group p-7 rounded-3xl bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                      {tool.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 font-outfit mb-2 group-hover:text-indigo-600 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5">
                    {tool.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 group-hover:gap-3 transition-all">
                  Usar ahora <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Publicaciones Recientes — Latest Articles */}
      <section className="mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-indigo-600"></span>
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">Publicaciones Recientes</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter font-outfit">
              Artículos Destacados
            </h2>
          </div>
          <Link href="/articulos" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 hover:gap-4 transition-all">
            Ver Biblioteca completa <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {latestArticles.map((article, index: number) => (
            <ArticleCard key={article.id} article={article} variant="default" priority={index < 2} />
          ))}
        </div>
      </section>

      {/* SECTION 2: Two Columns — Exploración Profunda + Sidebar de Guías */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3 mb-10">
            <span className="h-px w-10 bg-slate-900"></span>
            <h2 className="font-black text-slate-900 font-outfit uppercase tracking-widest text-xs">
              Exploración Profunda
            </h2>
          </div>
          <div className="space-y-6">
            {sidebarOriginals.map((article) => (
              <ArticleCard key={article.id} article={article} variant="horizontal" />
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-12">
          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 mb-8 flex justify-between items-center font-outfit">
              <span className="flex items-center gap-3">
                <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                Guías Destacadas
              </span>
              <Link href="/guias" className="text-[10px] uppercase font-black text-indigo-600 hover:text-indigo-800 tracking-widest">Ver todas &rarr;</Link>
            </h2>
            <div className="space-y-6">
              {[
                { title: "Python Moderno 2026", slug: "python-moderno", tag: "Tecnología", icon: Terminal },
                { title: "Nutrición Anti-inflamatoria", slug: "nutricion-antiinflamatoria", tag: "Salud", icon: Heart },
                { title: "Cómo Ahorrar Dinero", slug: "como-ahorrar-dinero", tag: "Finanzas", icon: TrendingUp },
                { title: "Minimalismo Digital", slug: "minimalismo-digital", tag: "Productividad", icon: Sparkles },
                { title: "Inteligencia Emocional", slug: "inteligencia-emocional", tag: "Crecimiento", icon: Brain },
                { title: "Aprender a Programar", slug: "aprender-a-programar", tag: "Tecnología", icon: Code },
              ].map((guide) => (
                <Link key={guide.slug} href={`/guias/${guide.slug}`} className="group block">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all flex-shrink-0">
                      <guide.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 line-clamp-2 leading-tight transition-colors font-inter">{guide.title}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{guide.tag}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[10px] font-medium text-slate-400">Guía práctica</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-slate-950 p-10 rounded-[40px] text-white text-center shadow-2xl shadow-indigo-900/10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"></div>
            <h3 className="font-outfit text-2xl font-black mb-6 leading-tight italic">&quot;La mejor forma de predecir el futuro es crearlo.&quot;</h3>
            <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em]">- Peter Drucker</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
