import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// No GitHub Pages o site roda numa subpasta: o workflow passa SITE_URL e BASE_PATH.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.psicologosergiogregorio.com.br',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
