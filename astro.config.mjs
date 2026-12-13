// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://brenosartori.github.io',
  integrations: [sitemap()],
  // Mantém os scripts em arquivos separados: a CSP bloqueia scripts embutidos no HTML.
  vite: { build: { assetsInlineLimit: 0 } },
});
