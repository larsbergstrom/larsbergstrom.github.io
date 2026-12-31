import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lars.com',
  integrations: [sitemap()],
  // Emit .html files so legacy Jekyll URLs (/blog.html, /.../post.html) resolve identically on GitHub Pages
  build: {
    format: 'file',
  },
  trailingSlash: 'never',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
    },
  },
});
