// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// French is the default language and lives at the root; English lives under /en/.
export default defineConfig({
  site: 'https://medialux.ca',
  output: 'static',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  // The Shop page became the About page (2026-12-18)
  redirects: {
    '/atelier': '/a-propos/',
    '/en/shop': '/en/about/',
    // The Beyond signs page was removed (2026-12-18)
    '/au-dela-de-l-enseigne': '/',
    '/en/beyond-signs': '/en/',
  },
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/styleguide'),
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-CA', en: 'en-CA' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
