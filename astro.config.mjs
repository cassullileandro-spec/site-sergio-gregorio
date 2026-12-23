import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, rm } from 'node:fs/promises';

// O Astro copia o original de toda capa do blog, até de artigo com data futura.
// Depois do build, apaga as capas (dia-NN.*) que nenhuma página usa.
const capasSoPublicadas = {
  name: 'capas-so-publicadas',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const paginas = (await readdir(dir, { recursive: true })).filter((f) => f.endsWith('.html'));
      const html = (await Promise.all(paginas.map((f) => readFile(new URL(encodeURI(f), dir), 'utf8')))).join('');
      const capas = (await readdir(new URL('_astro/', dir))).filter((f) => /^dia-\d+\./.test(f));
      await Promise.all(capas.filter((f) => !html.includes(f)).map((f) => rm(new URL(`_astro/${f}`, dir))));
    },
  },
};

// No GitHub Pages o site roda numa subpasta: o workflow passa SITE_URL e BASE_PATH.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.psicologosergiogregorio.com.br',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [sitemap(), capasSoPublicadas],
});
