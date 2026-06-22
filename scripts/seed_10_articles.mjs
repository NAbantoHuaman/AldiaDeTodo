import { PrismaClient } from '@prisma/client';
import { articlesPart1 } from './articles_part_1.mjs';
import { articlesPart2 } from './articles_part_2.mjs';
import { articlesPart3 } from './articles_part_3.mjs';
import { articlesPart4 } from './articles_part_4.mjs';

const prisma = new PrismaClient();

const allArticles = [
  ...articlesPart1,
  ...articlesPart2,
  ...articlesPart3,
  ...articlesPart4,
];

async function main() {
  console.log('Iniciando carga de 10 nuevos artículos premium...');

  // Fetch all categories from DB to map name to ID
  const dbCategories = await prisma.category.findMany();
  const categoryMap = {};
  for (const cat of dbCategories) {
    categoryMap[cat.name.trim()] = cat.id;
  }

  // Some articles might have categories not exactly matching, let's have a fallback
  const fallbackCatId = dbCategories.find(c => c.name === 'Cultura')?.id || dbCategories[0].id;

  let added = 0;

  for (const article of allArticles) {
    const catId = categoryMap[article.category] || fallbackCatId;

    try {
      const existing = await prisma.article.findUnique({
        where: { slug: article.slug },
      });

      if (!existing) {
        await prisma.article.create({
          data: {
            title: article.title,
            slug: article.slug,
            date: article.date,
            time: article.time,
            image: article.image,
            categoryId: catId,
            isNews: article.isNews,
            content: article.content,
          },
        });
        console.log(`✅ Añadido: ${article.title}`);
        added++;
      } else {
        console.log(`⚠️  Omitido (ya existe): ${article.title}`);
      }
    } catch (err) {
      console.error(`❌ Error insertando ${article.title}:`, err.message);
    }
  }

  console.log(`\n¡Carga completada! Se insertaron ${added} artículos nuevos.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
