import type { APIRoute } from 'astro';
import { PRODUCTS } from '../data/products';
import { withBase } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://www.cuboidportablecabins.com');
  const routes = [
    '/',
    '/products',
    '/calculator',
    '/about',
    '/contact',
    ...PRODUCTS.map((p) => `/products/${p.slug}`),
  ];

  const urls = routes
    .map((route) => {
      const loc = new URL(withBase(route), origin).href;
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
