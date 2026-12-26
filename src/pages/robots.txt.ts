import type { APIRoute } from 'astro';
import { SITE } from '../config';
// Le noindex des pages suffit à fermer le site ; on laisse les robots le lire.
export const GET: APIRoute = ({ site }) => new Response(
  `User-agent: *\nDisallow: /api/\n${SITE.indexable ? `\nSitemap: ${new URL('sitemap-index.xml', site)}\n` : ''}`, { headers: { 'Content-Type': 'text/plain' } });
