import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xindaliu.net',
  output: 'static',
  integrations: [
    sitemap({ filter: (page) => !/^\/edit\/?$/.test(new URL(page).pathname) })
  ],
  markdown: {
    shikiConfig: { theme: 'github-light' }
  }
});
