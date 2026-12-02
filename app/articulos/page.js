import { Suspense } from 'react';
import ArticleListClient from '@/components/ArticleListClient';
import prisma from '@/lib/prisma';
import { parseSpanishDate } from '@/lib/dateUtils';

export const revalidate = 60;

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp?.pagina || '1', 10) || 1);
  const canonical =
    page > 1
      ? `https://aldiadetodo.com/articulos?pagina=${page}`
      : 'https://aldiadetodo.com/articulos';

  return {
    title: page > 1 ? `Todos los Artículos — Página ${page}` : 'Todos los Artículos',
    description:
      'Explora nuestra colección de artículos prácticos sobre finanzas personales, productividad, tecnología, salud y crecimiento personal.',
    alternates: {
      canonical,
    },
  };
}

export default async function ArticleListPage({ searchParams }) {
  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp?.pagina || '1', 10) || 1);

  const dbArticles = await prisma.article.findMany({
    where: { isNews: false },
    select: {
      id: true,
      title: true,
      slug: true,
      date: true,
      time: true,
      image: true,
      content: true,
      category: { select: { name: true } },
    },
  });

  const rawArticles = dbArticles.sort((a, b) => parseSpanishDate(b.date) - parseSpanishDate(a.date));

  const rawCategories = await prisma.category.findMany({
    where: { articles: { some: { isNews: false } } },
    select: { name: true },
    orderBy: { name: 'asc' },
  });
  const categories = rawCategories.map((c) => c.name);

  // Strip full HTML content from client payload so /articulos stays fast and lightweight
  const allArticles = rawArticles.map((a) => {
    const plainText = a.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return {
      id: a.id,
      title: a.title,
      slug: a.slug,
      date: a.date,
      time: a.time,
      image: a.image,
      category: a.category.name,
      excerpt: plainText.length > 160 ? plainText.substring(0, 160) + '...' : plainText,
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 font-outfit">Todos los Artículos</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Explora nuestra biblioteca de artículos prácticos sobre finanzas, productividad, tecnología y bienestar.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        }
      >
        <ArticleListClient
          initialArticles={allArticles}
          categories={categories}
          initialPage={page}
        />
      </Suspense>
    </div>
  );
}
