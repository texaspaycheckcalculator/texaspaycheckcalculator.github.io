import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// The site is served from the root of https://texaspaycheckcalculator.github.io/
// Set SITE_URL at build time if a custom domain is added later.
export default defineConfig({
  site: process.env.SITE_URL || 'https://texaspaycheckcalculator.github.io',
  base: '/',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [preact()],
  devToolbar: { enabled: false },
});
