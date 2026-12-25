import type { APIRoute } from 'astro';

const pages = ['', 'clinilink', 'fleet', 'emergency', 'assembly', 'exchain'];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((page) => new URL(page && `projects/${page}/`, site).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
