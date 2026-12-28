// Gera o site com todos os artigos do blog num build só, cada um abrindo na sua data.
// Motivo: assim o blog não depende de um build por dia na StayCloud.
// O script "build" do package.json precisa conter `astro build`: é por ele que a StayCloud reconhece
// um site estático e usa o Caddyfile. Sem isso o app não inicia (CrashLoopBackOff).
// Roda depois do `astro build`, que deixa em dist/ o site de hoje. Para cada data futura de artigo, vai para dist/_dias/AAAA-MM-DD/ só o que muda naquele dia. O Caddyfile escolhe pela hora
// do servidor e responde 404 a quem tentar abrir /_dias/ direto.
// Com artigo novo ou data trocada, rode: node scripts/build-por-data.mjs --caddyfile
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const datas = [...new Set(
  readdirSync('src/content/blog').filter((f) => f.endsWith('.md'))
    .map((f) => readFileSync(`src/content/blog/${f}`, 'utf8').match(/^data: *(\d{4}-\d{2}-\d{2})/m)[1]),
)].sort();

// Trecho do Caddyfile: a data mais nova que já chegou e tem o arquivo pedido ganha.
const INICIO = '\t# >>> datas do blog (gerado por scripts/build-por-data.mjs --caddyfile)';
const FIM = '\t# <<< datas do blog';
const trecho = [INICIO, `\t# ${datas.length} artigos, de ${datas[0]} a ${datas.at(-1)}`, ...[...datas].reverse().flatMap((d) => {
  const m = `@d${d.replaceAll('-', '')}`;
  return [
    `\t\t${m} {`,
    '\t\t\tnot path /_dias/*',
    `\t\t\texpression \`int({time.now.unix}) >= ${Date.parse(`${d}T00:00:00-03:00`) / 1000}\``,
    `\t\t\tfile /_dias/${d}{path} /_dias/${d}{path}/index.html`,
    '\t\t}',
    `\t\trewrite ${m} {file_match.relative}`,
  ];
}), FIM].join('\n');
const caddy = readFileSync('Caddyfile', 'utf8');
const atualizado = caddy.slice(0, caddy.indexOf(INICIO)) + trecho + caddy.slice(caddy.indexOf(FIM) + FIM.length);
if (process.argv.includes('--caddyfile')) {
  writeFileSync('Caddyfile', atualizado);
  process.exit();
}
if (atualizado !== caddy) throw new Error('Caddyfile desatualizado: rode node scripts/build-por-data.mjs --caddyfile');

const gerar = (saida, hoje) => execFileSync(process.execPath,
  ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', saida, '--silent'],
  { stdio: 'inherit', env: { ...process.env, BLOG_HOJE: hoje } });
const arquivos = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name).slice(dir.length + 1));
const hash = (f) => createHash('sha1').update(readFileSync(f)).digest('hex');

const hoje = process.env.BLOG_HOJE ?? new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Fortaleza' });
const TMP = '.build-data';
const atual = new Map(arquivos('dist').map((f) => [f, hash(join('dist', f))]));
for (const d of datas.filter((x) => x > hoje)) {
  gerar(TMP, d);
  let n = 0;
  for (const f of arquivos(TMP)) {
    const h = hash(join(TMP, f));
    if (atual.get(f) === h) continue;
    atual.set(f, h);
    const destino = join('dist/_dias', d, f);
    mkdirSync(dirname(destino), { recursive: true });
    cpSync(join(TMP, f), destino);
    n++;
  }
  console.log(`${d}: ${n} arquivos`);
}
if (existsSync(TMP)) rmSync(TMP, { recursive: true });
