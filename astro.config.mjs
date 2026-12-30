import { defineConfig } from 'astro/config';
import { bundleReview } from './scripts/bundle-review.mjs';

export default defineConfig({
  site: 'https://zarichniuk.dev',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'uk'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  build: {
    // Keeps `uk/404.astro` as `uk/404.html`, where Cloudflare looks for it.
    // Every other page is an `index.astro`, so its URL ends with a slash.
    format: 'preserve',
    // The Content-Security-Policy in `public/_headers` blocks inline styles.
    inlineStylesheets: 'never',
  },
  integrations: [bundleReview({ approved: ['normalize.css'] })],
});
