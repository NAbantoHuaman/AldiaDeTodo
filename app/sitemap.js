import prisma from '../lib/prisma';
import { guidesData } from '../lib/guidesData';
import { toolsData } from '../lib/toolsData';

export const dynamic = 'force-dynamic';

const BASE_URL = 'https://aldiadetodo.com';

const REFRESH_DATE = new Date('2026-12-07');
const SITE_LAUNCH_DATE = new Date('2026-03-01');

export default async function sitemap() {
  const staticPages = [
    {
      url: BASE_URL,
      lastModified: REFRESH_DATE,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/herramientas`,
      lastModified: REFRESH_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/guias`,
      lastModified: REFRESH_DATE,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/articulos`,
      lastModified: REFRESH_DATE,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/categoria`,
      lastModified: REFRESH_DATE,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/acerca`,
      lastModified: REFRESH_DATE,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/contacto`,
      lastModified: SITE_LAUNCH_DATE,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacidad`,
      lastModified: REFRESH_DATE,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: REFRESH_DATE,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];

  const toolPages = toolsData.map((tool) => ({
    url: `${BASE_URL}/herramientas/${tool.slug}`,
    lastModified: REFRESH_DATE,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const guidePages = guidesData.map((guide) => ({
    url: `${BASE_URL}/guias/${guide.slug}`,
    lastModified: REFRESH_DATE,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const articles = await prisma.article.findMany({
    where: { isNews: false },
    select: { slug: true, updatedAt: true },
  });

  const articlePages = articles.map((article) => ({
    url: `${BASE_URL}/articulos/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const categories = await prisma.category.findMany({
    where: {
      articles: { some: { isNews: false } },
    },
    select: { name: true },
  });

  const categoryPages = categories.map((cat) => ({
    url: `${BASE_URL}/categoria/${encodeURIComponent(cat.name.toLowerCase().replace(/\s+/g, '-'))}`,
    lastModified: REFRESH_DATE,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [...staticPages, ...toolPages, ...guidePages, ...articlePages, ...categoryPages];
}
