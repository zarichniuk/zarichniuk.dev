import { defineConfig, fontProviders } from 'astro/config';
import { bundleReview } from './scripts/bundle-review.mjs';
import { codeClasses } from './scripts/code-classes.mjs';
import { inlineCsp } from './scripts/inline-csp.mjs';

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
    // Inline styles are blocked unless their hash is in the Content-Security-Policy.
    inlineStylesheets: 'never',
  },
  fonts: [
    {
      // Downloaded during the build and served from our own domain.
      provider: fontProviders.google(),
      name: 'Source Serif 4',
      cssVariable: '--font-serif',
      weights: [400, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'cyrillic'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
  markdown: {
    shikiConfig: { theme: 'css-variables', transformers: [codeClasses] },
  },
  integrations: [bundleReview({ approved: ['normalize.css'] }), inlineCsp()],
});
