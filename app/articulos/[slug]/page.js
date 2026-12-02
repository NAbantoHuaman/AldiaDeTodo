import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ChevronRight, TrendingUp, Calendar, Wrench, ArrowRight } from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import ShareButtons from '@/components/ShareButtons';
import AuthorBox from '@/components/AuthorBox';
import prisma from '@/lib/prisma';
import { parseSpanishDateToISO } from '@/lib/dateUtils';
import { getRelevantTools } from '@/lib/toolsData';

export const revalidate = 60;
export const dynamicParams = true;

function cleanBrandTitle(title = '') {
  return title.replace(/\s*\|\s*AldiaDeTodo\s*$/i, '').trim();
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const dbArticle = await prisma.article.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!dbArticle || dbArticle.isNews) {
    return {
      title: 'Artículo no encontrado',
      description: 'El artículo que buscas no existe o fue retirado.',
      robots: { index: false, follow: false },
    };
  }

  const plainText = dbArticle.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const excerpt = plainText.substring(0, 155) + (plainText.length > 155 ? '...' : '');
  const isoDate = parseSpanishDateToISO(dbArticle.date);
  const cleanTitle = cleanBrandTitle(dbArticle.title);

  return {
    title: cleanTitle,
    description: excerpt || `Lee el artículo completo sobre ${cleanTitle} en AldiaDeTodo.`,
    openGraph: {
      title: cleanTitle,
      description: excerpt || `Lee más sobre ${cleanTitle}.`,
      url: `https://aldiadetodo.com/articulos/${dbArticle.slug}`,
      type: 'article',
      images: [
        {
          url: dbArticle.image || 'https://aldiadetodo.com/images/default-hero.jpg',
          width: 1200,
          height: 630,
          alt: cleanTitle,
        },
      ],
      authors: ['Néstor Abanto Huamán'],
      publishedTime: isoDate,
    },
    twitter: {
      card: 'summary_large_image',
      title: cleanTitle,
      description: excerpt,
      images: [dbArticle.image || 'https://aldiadetodo.com/images/default-hero.jpg'],
    },
    alternates: {
      canonical: `https://aldiadetodo.com/articulos/${dbArticle.slug}`,
    },
  };
}

export default async function ArticleDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const dbArticle = await prisma.article.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!dbArticle || dbArticle.isNews) {
    notFound();
  }

  const plainText = dbArticle.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const excerpt = plainText.substring(0, 155) + (plainText.length > 155 ? '...' : '');
  const cleanTitle = cleanBrandTitle(dbArticle.title);

  const article = {
    id: dbArticle.id,
    title: cleanTitle,
    slug: dbArticle.slug,
    date: dbArticle.date,
    image: dbArticle.image,
    category: dbArticle.category.name,
    excerpt,
  };
  const htmlContent = dbArticle.content;
  const isoDate = parseSpanishDateToISO(article.date);
  const modifiedIso =
    dbArticle.updatedAt && dbArticle.updatedAt.getTime() > new Date(isoDate).getTime()
      ? dbArticle.updatedAt.toISOString()
      : isoDate;

  const relatedRaw = await prisma.article.findMany({
    where: {
      categoryId: dbArticle.categoryId,
      isNews: false,
      slug: { not: slug },
    },
    take: 3,
    orderBy: { id: 'desc' },
    select: {
      id: true,
      title: true,
      slug: true,
      date: true,
      image: true,
      content: true,
      category: { select: { name: true } },
    },
  });

  const relatedArticles = relatedRaw.map((r) => {
    const rText = r.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return {
      id: r.id,
      title: cleanBrandTitle(r.title),
      slug: r.slug,
      date: r.date,
      image: r.image,
      category: r.category.name,
      excerpt: rText.substring(0, 140) + '...',
    };
  });

  const relevantTool = getRelevantTools(article.category)[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    image: [article.image || 'https://aldiadetodo.com/images/default-hero.jpg'],
    datePublished: isoDate,
    dateModified: modifiedIso,
    description: article.excerpt,
    author: [
      {
        '@type': 'Person',
        name: 'Néstor Abanto Huamán',
        url: 'https://aldiadetodo.com/acerca',
      },
    ],
    publisher: {
      '@type': 'Organization',
      name: 'AldiaDeTodo',
      logo: {
        '@type': 'ImageObject',
        url: 'https://aldiadetodo.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://aldiadetodo.com/articulos/${article.slug}`,
    },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://aldiadetodo.com' },
      { '@type': 'ListItem', position: 2, name: 'Artículos', item: 'https://aldiadetodo.com/articulos' },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `https://aldiadetodo.com/articulos/${article.slug}`,
      },
    ],
  };

  return (
    <article className="min-h-screen bg-white font-inter">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* Hero Section */}
      <div className="relative w-full bg-slate-950 overflow-hidden flex flex-col justify-center pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={article.image || '/images/default-hero.jpg'}
            alt=""
            fill
            sizes="100vw"
            className="object-cover blur-2xl opacity-40 scale-110"
          />
        </div>

        <div className="container mx-auto h-full relative z-30 flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 max-w-7xl gap-8 lg:gap-12">
          <div className="block lg:hidden w-full aspect-video relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 mb-4 animate-in zoom-in-95 duration-700">
            <Image
              src={article.image || '/images/default-hero.jpg'}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 400px"
              priority
              className="object-cover"
            />
          </div>

          <div className="max-w-4xl text-left flex-1 w-full">
            <div className="inline-flex items-center gap-3 mb-6 lg:mb-8 animate-in fade-in slide-in-from-left-4 duration-500">
              <span className="h-px w-10 bg-indigo-500"></span>
              <span className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.3em] font-inter">
                {article.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-8 lg:mb-10 leading-[1.1] tracking-tighter font-outfit animate-fade-in-up line-clamp-4">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 lg:gap-8 text-slate-300 text-[10px] font-black uppercase tracking-[0.15em] font-inter animate-in fade-in duration-700 delay-300">
              <div className="flex items-center gap-2.5 bg-indigo-950/60 py-1.5 px-3 rounded-full border border-indigo-500/30">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <span className="text-indigo-200 italic">Artículo práctico</span>
              </div>
              <span className="flex items-center gap-2.5 bg-white/10 py-1.5 px-3 rounded-full border border-white/10 text-slate-200">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                {article.date || '2026'}
              </span>
              <span className="flex items-center gap-3 border-l border-slate-700 pl-6 lg:pl-8">
                <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] text-white font-black shadow-lg shadow-indigo-500/20">
                  N
                </div>
                <span className="text-slate-100">Néstor Abanto Huamán</span>
              </span>
            </div>
          </div>

          <div className="hidden lg:block w-[400px] h-[480px] relative rounded-[40px] overflow-hidden shadow-2xl border border-white/10 rotate-3 animate-in zoom-in-95 duration-1000 flex-shrink-0">
            <Image
              src={article.image || '/images/default-hero.jpg'}
              alt={article.title}
              fill
              sizes="400px"
              priority
              className="object-cover"
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-800/80 z-20"></div>
      </div>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Author/Share Bar */}
        <div className="flex justify-between items-center border-b border-slate-100 pb-10 mb-12">
          <div className="flex items-center space-x-5">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-900 font-black text-xl font-outfit shadow-sm">
              N
            </div>
            <div>
              <p className="text-sm font-black text-slate-900 uppercase tracking-widest font-inter">
                Néstor Abanto Huamán
              </p>
              <p className="text-xs text-slate-400 font-medium">Editor de AldiaDeTodo</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] hidden md:block">
              Compartir
            </span>
            <ShareButtons
              url={`https://aldiadetodo.com/articulos/${article.slug}`}
              title={article.title}
            />
          </div>
        </div>

        {/* Body Content */}
        <div className="prose prose-lg prose-indigo max-w-none text-slate-800 leading-relaxed space-y-10 font-medium">
          <div
            className="animate-in fade-in duration-1000"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>

        {/* Contextual Interactive Tool Callout */}
        {relevantTool && (
          <div className="mt-14 p-7 rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-slate-50 border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-2">
                <Wrench className="w-3.5 h-3.5" /> Herramienta gratuita recomendada
              </div>
              <h3 className="text-xl font-black text-slate-900 font-outfit mb-1">
                {relevantTool.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed m-0">
                {relevantTool.description}
              </p>
            </div>
            <Link
              href={`/herramientas/${relevantTool.slug}`}
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3.5 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition shadow-md"
            >
              Abrir herramienta <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* E-E-A-T Author Box */}
        <AuthorBox datePublished={article.date || '2026'} dateReviewed="Diciembre 2026" />

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-100">
            <h2 className="text-2xl font-black text-slate-900 font-outfit mb-6">
              Artículos relacionados en {article.category}
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.id} article={rel} variant="compact" />
              ))}
            </div>
          </section>
        )}

        {/* Navigation */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/articulos"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white border border-slate-200 text-slate-600 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
            Volver al Feed de Artículos
          </Link>
        </div>
      </div>
    </article>
  );
}
