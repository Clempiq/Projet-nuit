import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const adresse = process.env.PUBLIC_SITE
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4321');

export default defineConfig({
  // Adresse : domaine choisi, sinon celui que Vercel attribue au projet
  site: adresse,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), sitemap({ filter: (p) => !/\/(merci|mentions-legales|conditions|confidentialite)$/.test(p) })],
});
