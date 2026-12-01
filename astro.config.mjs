import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://houseofhazards-lab.github.io',
  output: 'static',
  integrations: [sitemap()],
});
