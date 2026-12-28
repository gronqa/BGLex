import type { APIRoute } from 'astro';

// Each public page, including each blog post, has its own static .astro file.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter(file => !file.includes('/_') && !file.includes('['))
  .filter(file => file !== './404.astro' && file !== './500.astro')
  .map(file => file.slice(1).replace(/\.astro$/, '').replace(/\/index$/, '') + '/')
  .sort();

export const GET: APIRoute = ({ site }) => {
  const entries = pages.map(path => {
    const url = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
