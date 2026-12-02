import prisma from '@/lib/prisma';
import ArticleCard from '@/components/ArticleCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { parseSpanishDate } from '@/lib/dateUtils';

function fromSlug(slug) {
  return decodeURIComponent(slug).replace(/-/g, ' ');
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const searchName = fromSlug(slug);

  let category = await prisma.category.findFirst({
    where: {
      name: { equals: searchName, mode: 'insensitive' },
      articles: { some: { isNews: false } },
    },
  });
  if (!category) {
    category = await prisma.category.findFirst({
      where: {
        name: { contains: searchName, mode: 'insensitive' },
        articles: { some: { isNews: false } },
      },
    });
  }

  if (!category) {
    return {
      title: 'Categoría no encontrada',
      description: 'La categoría solicitada no existe.',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${category.name} — Artículos y Guías`,
    description: `Explora todos nuestros artículos sobre ${category.name}. Consejos prácticos, guías y herramientas para tu día a día.`,
    openGraph: {
      title: `${category.name} | AldiaDeTodo`,
      description: `Artículos sobre ${category.name} en AldiaDeTodo.`,
      url: `https://aldiadetodo.com/categoria/${slug}`,
      type: 'website',
    },
    alternates: {
      canonical: `https://aldiadetodo.com/categoria/${slug}`,
    },
  };
}

export const dynamicParams = true;
export const revalidate = 60;

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const searchName = fromSlug(slug);

  let category = await prisma.category.findFirst({
    where: {
      name: { equals: searchName, mode: 'insensitive' },
      articles: { some: { isNews: false } },
    },
  });
  if (!category) {
    category = await prisma.category.findFirst({
      where: {
        name: { contains: searchName, mode: 'insensitive' },
        articles: { some: { isNews: false } },
      },
    });
  }

  if (!category) {
    notFound();
  }

  const articles = await prisma.article.findMany({
    where: { categoryId: category.id, isNews: false },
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

  const sortedArticles = articles
    .sort((a, b) => parseSpanishDate(b.date) - parseSpanishDate(a.date))
    .map((a) => {
      const plainText = a.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      return {
        id: a.id,
        title: a.title,
        slug: a.slug,
        date: a.date,
        time: a.time,
        image: a.image,
        category: a.category.name,
        excerpt: plainText.substring(0, 150) + '...',
      };
    });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category.name} — AldiaDeTodo`,
    description: `Artículos sobre ${category.name}`,
    url: `https://aldiadetodo.com/categoria/${slug}`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'AldiaDeTodo',
      url: 'https://aldiadetodo.com',
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-widest mb-4">
          <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
          Categoría
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-outfit">
          {category.name}
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          {sortedArticles.length} artículo{sortedArticles.length !== 1 ? 's' : ''} disponible
          {sortedArticles.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedArticles.map((article) => (
          <div key={article.id}>
            <ArticleCard article={article} />
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/categoria" className="text-sm text-gray-500 hover:text-indigo-600 transition">
          ← Ver todas las categorías
        </Link>
      </div>
    </div>
  );
}
