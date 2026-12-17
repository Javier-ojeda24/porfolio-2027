// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Public URL of the deployed site. Override with SITE_URL when the final domain is known.
const site = process.env.SITE_URL ?? 'https://javier-ojeda-frontend.netlify.app';

// https://astro.build/config
export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  // One small page: inline the CSS so it does not block rendering with an extra request.
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      // "/" is only the language-redirect page, not content.
      filter: (page) => new URL(page).pathname !== '/',
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
    }),
  ],
});
