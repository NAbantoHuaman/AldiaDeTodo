import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando purga de noticias y widgets de la base de datos...');

  // Eliminar todos los artículos que son noticias (isNews: true)
  const deletedNews = await prisma.article.deleteMany({
    where: {
      isNews: true,
    },
  });

  console.log(`Se han eliminado ${deletedNews.count} noticias RSS de la base de datos.`);

  // Opcional: Eliminar categorías huérfanas si ya no tienen artículos
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { articles: true }
      }
    }
  });

  let deletedCategories = 0;
  for (const cat of categories) {
    if (cat._count.articles === 0) {
      await prisma.category.delete({
        where: { id: cat.id }
      });
      console.log(`Se ha eliminado la categoría vacía: ${cat.name}`);
      deletedCategories++;
    }
  }

  console.log(`Purga completada. Se eliminaron ${deletedNews.count} artículos y ${deletedCategories} categorías.`);
}

main()
  .catch((e) => {
    console.error('Error durante la purga:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
