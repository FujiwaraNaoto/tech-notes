// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages (project page) 用の設定
// https://<user>.github.io/<repo>/ で公開される
export default defineConfig({
  site: 'https://fujiwaranaoto.github.io',
  base: '/tech-notes',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
