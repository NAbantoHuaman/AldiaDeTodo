export default function robots() {
  return {
    rules: [
      {
        userAgent: 'Mediapartners-Google',
        allow: ['/', '/herramientas/', '/guias/', '/articulos/', '/categoria/'],
        disallow: ['/api/'],
      },
      {
        userAgent: '*',
        allow: ['/', '/herramientas/', '/guias/', '/articulos/', '/categoria/'],
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://aldiadetodo.com/sitemap.xml',
  };
}
