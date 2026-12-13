// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://brenosartori.github.io',
  // Mantém os scripts em arquivos separados: a CSP bloqueia scripts embutidos no HTML.
  vite: { build: { assetsInlineLimit: 0 } },
});
