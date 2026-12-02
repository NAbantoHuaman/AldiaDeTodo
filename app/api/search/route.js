import prisma from '@/lib/prisma';
import { guidesData } from '@/lib/guidesData';
import { toolsData } from '@/lib/toolsData';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get('q') || '').trim();

    if (!query || query.length < 2) {
      return NextResponse.json({ articles: [], guides: [], tools: [] });
    }

    const lowerQuery = query.toLowerCase();

    // 1. Search DB Articles
    const articles = await prisma.article.findMany({
      where: {
        isNews: false,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { content: { contains: query, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        title: true,
        slug: true,
        date: true,
        category: {
          select: { name: true },
        },
      },
      take: 8,
      orderBy: { id: 'desc' },
    });

    // 2. Search Static Guides
    const guides = guidesData
      .filter((g) => {
        const titleMatch = g.title.toLowerCase().includes(lowerQuery);
        const excerptMatch = g.excerpt && g.excerpt.toLowerCase().includes(lowerQuery);
        const tagMatch = g.tags && g.tags.some((t) => t.toLowerCase().includes(lowerQuery));
        const catMatch = g.category && g.category.toLowerCase().includes(lowerQuery);
        return titleMatch || excerptMatch || tagMatch || catMatch;
      })
      .slice(0, 6)
      .map((g) => ({
        title: g.title,
        slug: g.slug,
        excerpt: g.excerpt,
        category: g.category,
        readTime: g.readTime,
      }));

    // 3. Search Interactive Tools
    const tools = toolsData
      .filter((t) => {
        const titleMatch = t.title.toLowerCase().includes(lowerQuery);
        const descMatch = t.description.toLowerCase().includes(lowerQuery);
        const tagMatch = t.tags.some((tag) => tag.toLowerCase().includes(lowerQuery));
        const catMatch = t.category.toLowerCase().includes(lowerQuery);
        return titleMatch || descMatch || tagMatch || catMatch;
      })
      .slice(0, 4)
      .map((t) => ({
        title: t.title,
        slug: t.slug,
        description: t.description,
        category: t.category,
      }));

    return NextResponse.json({
      articles: articles.map((a) => ({
        id: a.id,
        title: a.title,
        slug: a.slug,
        date: a.date,
        category: a.category?.name || 'General',
      })),
      guides,
      tools,
    });
  } catch (error) {
    console.error('Error in /api/search:', error);
    return NextResponse.json(
      { error: 'Error al buscar contenido', articles: [], guides: [], tools: [] },
      { status: 500 }
    );
  }
}
