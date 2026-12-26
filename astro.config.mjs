import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE || 'https://farfouillo.vercel.app',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), sitemap({ filter: (p) => !/\/(merci|mentions-legales|conditions|confidentialite)$/.test(p) })],
});
