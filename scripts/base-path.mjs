// Prefixa com BASE_PATH os caminhos absolutos ("/img", "/sobre/", url(/fonts)) do build, para o GitHub Pages.
// shortcut: reescreve o texto do dist/ depois do build; some quando o site tiver domínio próprio (BASE_PATH vazio).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
if (!base) process.exit(0);

const prefixar = (texto) =>
  texto.replace(/(=["']|url\(["']?)\/(?!\/)(?!_astro\/)/g, (m, antes, i, s) =>
    s.startsWith(base.slice(1) + '/', i + m.length) ? m : `${antes}${base}/`);

// autoteste
console.assert(prefixar('href="/sobre/"') === `href="${base}/sobre/"`);
console.assert(prefixar(`src="${base}/x.webp"`) === `src="${base}/x.webp"`);
console.assert(prefixar('href="//cdn.x"') === 'href="//cdn.x"');

const andar = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? andar(p) : [p];
});
for (const arq of andar('dist').filter((p) => /\.(html|css)$/.test(p))) {
  writeFileSync(arq, prefixar(readFileSync(arq, 'utf8')));
}
