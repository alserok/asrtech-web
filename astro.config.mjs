// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://alserok.github.io/asrtech-web
// Both values are overridable so the same build works for a custom domain
// later: SITE_URL=https://asrtech.dev BASE_PATH=/ npm run build
const site = process.env.SITE_URL || 'https://alserok.github.io';
const base = process.env.BASE_PATH ?? '/asrtech-web';

export default defineConfig({
  site,
  base,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
