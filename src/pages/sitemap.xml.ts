import type { APIRoute } from 'astro';

// Enumerate the real page files at build time so the sitemap cannot drift
// from the site. Excludes the 404 page and any dynamic routes.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((file) => !file.includes('404') && !file.includes('['))
  .map((file) =>
    file
      .replace(/^\.\//, '')
      .replace(/\.astro$/, '')
      .replace(/\/index$/, '')
      .replace(/^index$/, '')
  )
  .map((route) => new URL(route ? `/${route}/` : '/', 'https://danryanneff.com').href)
  .sort();

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
