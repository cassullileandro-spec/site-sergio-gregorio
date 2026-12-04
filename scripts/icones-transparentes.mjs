// Tira o fundo branco dos ícones 3D: preenche a partir das bordas só os pixels quase brancos ligados ao fundo.
// Uso: node scripts/icones-transparentes.mjs <pasta-png> <pasta-saida-webp>
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const [entrada, saida] = process.argv.slice(2);
const LIMIAR = 232; // acima disso (nos 3 canais) conta como fundo
const SUAVE = 205;  // entre SUAVE e LIMIAR, na borda do recorte, vira semitransparente

async function recortar(arq) {
  const { data, info } = await sharp(arq).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const claro = (i, lim) => data[i] >= lim && data[i + 1] >= lim && data[i + 2] >= lim;
  const fundo = new Uint8Array(w * h);
  const fila = [];
  for (let x = 0; x < w; x++) fila.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) fila.push(y * w, y * w + w - 1);
  while (fila.length) {
    const p = fila.pop();
    if (fundo[p] || !claro(p * 4, LIMIAR)) continue;
    fundo[p] = 1;
    const x = p % w, y = (p / w) | 0;
    if (x > 0) fila.push(p - 1); if (x < w - 1) fila.push(p + 1);
    if (y > 0) fila.push(p - w); if (y < h - 1) fila.push(p + w);
  }
  // buracos fechados (meio de setas, arco de fone): regiões brancas grandes que não tocam a borda
  const visto = new Uint8Array(w * h);
  for (let s = 0; s < w * h; s++) {
    if (fundo[s] || visto[s] || !claro(s * 4, 240)) continue;
    const regiao = []; const pilha = [s]; visto[s] = 1;
    while (pilha.length) {
      const p = pilha.pop(); regiao.push(p);
      const x = p % w, y = (p / w) | 0;
      for (const q of [x > 0 && p - 1, x < w - 1 && p + 1, y > 0 && p - w, y < h - 1 && p + w]) {
        if (q !== false && !visto[q] && !fundo[q] && claro(q * 4, 240)) { visto[q] = 1; pilha.push(q); }
      }
    }
    if (regiao.length > w * h * 0.004) for (const p of regiao) fundo[p] = 1;
  }
  for (let p = 0; p < w * h; p++) {
    const i = p * 4;
    if (fundo[p]) { data[i + 3] = 0; continue; }
    const x = p % w, y = (p / w) | 0;
    const vizinhoFundo = (x > 0 && fundo[p - 1]) || (x < w - 1 && fundo[p + 1]) || (y > 0 && fundo[p - w]) || (y < h - 1 && fundo[p + w]);
    if (vizinhoFundo && claro(i, SUAVE)) {
      const m = Math.min(data[i], data[i + 1], data[i + 2]);
      data[i + 3] = Math.round(255 * (255 - m) / (255 - SUAVE));
    }
  }
  return { fundo: fundo.reduce((a, b) => a + b, 0) / (w * h), img: sharp(data, { raw: info }) };
}

for (const n of readdirSync(entrada).filter((n) => /^(area|servico|passo-icone)-.*\.png$/.test(n))) {
  const { fundo, img } = await recortar(join(entrada, n));
  if (fundo < 0.2) console.warn(`atenção: ${n} teve só ${(fundo * 100).toFixed(0)}% de fundo removido`);
  await img.trim({ threshold: 0 }).resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82, alphaQuality: 90 }).toFile(join(saida, n.replace('.png', '.webp')));
}
