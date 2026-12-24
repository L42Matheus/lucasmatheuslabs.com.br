import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  // SITE_URL troca o endereço enquanto o domínio não está no ar.
  site: process.env.SITE_URL || 'https://lucasmatheuslabs.com.br',
  integrations: [sitemap()],
});
