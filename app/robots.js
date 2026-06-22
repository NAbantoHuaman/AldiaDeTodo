export default function robots() {
  return {
    rules: [
      {
        // AdSense crawler — block ALL non-original content paths
        userAgent: 'Mediapartners-Google',
        allow: ['/', '/guias/', '/articulos/'],
        disallow: ['/api/'],
      },
      {
        userAgent: '*',
        allow: ['/', '/guias/', '/articulos/'],
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://aldiadetodo.com/sitemap.xml',
  };
}
