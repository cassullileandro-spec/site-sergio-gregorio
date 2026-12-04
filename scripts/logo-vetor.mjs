// Vetoriza a logo oficial (JPG 1080px do Drive do Sérgio) com potrace, em dois grupos de cor:
// "base" (metade de cima do símbolo, fio e "Sérgio") e "destaque" (metade de baixo, "Gregório" e "PSICÓLOGO").
// Uso: node scripts/logo-vetor.mjs ../material/logo/SergioGregorio_LOGOH_BW.jpg src/components/logo-paths.json
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [entrada, saida] = process.argv.slice(2);
const { data, info } = await sharp(entrada).greyscale().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const escuro = (x, y) => data[y * W + x] < 128;

// recorte justo na arte
let x0 = W, y0 = H, x1 = 0, y1 = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (escuro(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
const w = x1 - x0 + 1, h = y1 - y0 + 1;

// regiões medidas no arquivo LOGOH_BW (coordenadas da imagem inteira)
const destaque = (x, y) =>
  (x < 230 && (y >= 517 && !(x < 110 && y < 565))) || // metade de baixo do "S"
  (x >= 606 && y < 594) ||                             // "Gregório"
  (x > 530 && y >= 594);                               // "PSICÓLOGO"

const tmp = mkdtempSync(join(tmpdir(), 'logo-'));
function tracar(nome, filtro) {
  let pbm = `P1\n${w} ${h}\n`;
  for (let y = y0; y <= y1; y++) { let l = ''; for (let x = x0; x <= x1; x++) l += escuro(x, y) && filtro(x, y) ? '1' : '0'; pbm += l + '\n'; }
  const arq = join(tmp, `${nome}.pbm`);
  writeFileSync(arq, pbm);
  const svg = execFileSync('potrace', ['-s', '-o', '-', '--flat', '-a', '1', '-O', '0.4', arq]).toString();
  const transform = svg.match(/<g transform="([^"]+)"/)[1];
  const d = [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1].replace(/\s+/g, ' ')).join(' ');
  return { transform, d };
}

const base = tracar('base', (x, y) => !destaque(x, y));
const real = tracar('destaque', destaque);
console.assert(base.d.length > 500 && real.d.length > 500, 'algum grupo saiu vazio: confira as regiões');
// símbolo sozinho (favicon), com o mesmo recorte
const simbolo = { base: tracar('sb', (x, y) => x < 230 && !destaque(x, y)), destaque: tracar('sd', (x, y) => x < 230 && destaque(x, y)) };
writeFileSync(saida, JSON.stringify({ w, h, base, destaque: real, simbolo }));
console.log(`ok ${w}x${h} (recorte ${x0},${y0})`);
