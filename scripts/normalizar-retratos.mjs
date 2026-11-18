/**
 * Normaliza los retratos del equipo: recorta el fondo plano de estudio, suaviza el
 * borde del recorte e iguala encuadre y tamaño de cara entre todas las fotos.
 *
 *   node scripts/normalizar-retratos.mjs
 *
 * Entrada: docs/referencias (originales del cliente, tal cual llegan).
 * Salida:  src/assets/images/equipo/*.webp — lienzos de 640x570 con el sujeto
 *          sangrando por abajo, listos para <Image /> en Team.astro.
 *
 * El encuadre sale de tres medidas tomadas a mano sobre el original (ver `jobs`), no
 * de la silueta: medir el ancho de la cabeza incluía el pelo, así que las melenas
 * largas salían con la cara pequeña y los pelos cortos con la cara enorme. La línea
 * de los ojos y la distancia ojos→mentón no dependen del peinado, así que igualarlas
 * deja todas las caras al mismo tamaño y a la misma altura.
 *
 * Para medir un retrato nuevo: `node scripts/normalizar-retratos.mjs --reglas` deja
 * en docs/referencias/_reglas/ una copia de cada original con una regla en píxeles
 * del propio archivo encima. Se leen ahí los tres valores y se anotan en `jobs`.
 */

import sharp from 'sharp';
import fs from 'node:fs';

const SRC = 'docs/referencias';
const DEST = 'src/assets/images/equipo';

const FRAME_W = 640;
const FRAME_H = 570;
const EYE_Y = 210; // altura de la línea de los ojos dentro del encuadre
const EYE_CHIN = 118; // distancia ojos→mentón a la que se lleva toda cara

/**
 * Un trabajo por retrato:
 *   archivo    nombre del original en docs/referencias
 *   fondoPlano true solo si viene sobre el gris de estudio (209,209,209)
 *   ojosY      línea de los ojos, en píxeles del original
 *   ojosX      punto medio entre las dos pupilas, en píxeles del original
 *   mentonY    borde inferior del mentón, en píxeles del original
 */
const jobs = [
  { slug: 'monica', archivo: 'team-monica.jpg', fondoPlano: true, ojosY: 190, ojosX: 209, mentonY: 305 },
  { slug: 'isabel', archivo: 'team isa.png', fondoPlano: false, ojosY: 136, ojosX: 281, mentonY: 244 },
  { slug: 'alejandro', archivo: 'team-alejo.jpg', fondoPlano: true, ojosY: 179, ojosX: 246, mentonY: 323 },
  { slug: 'maria-alejandra', archivo: 'team maria.png', fondoPlano: false, ojosY: 275, ojosX: 423, mentonY: 473 },
];

/** Marca como fondo todo lo que enlaza con el borde y casa con el gris plano del estudio. */
function floodBackground(data, w, h, ch, bg, tol) {
  const mask = new Uint8Array(w * h);
  const stack = [];
  const isBg = (i) => {
    const o = i * ch;
    return (
      Math.abs(data[o] - bg) <= tol &&
      Math.abs(data[o + 1] - bg) <= tol &&
      Math.abs(data[o + 2] - bg) <= tol
    );
  };
  const push = (x, y) => {
    const i = y * w + x;
    if (!mask[i] && isBg(i)) { mask[i] = 1; stack.push(i); }
  };
  for (let x = 0; x < w; x++) push(x, 0);
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (stack.length) {
    const i = stack.pop();
    const x = i % w, y = (i / w) | 0;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }
  return mask;
}

/** Come 1 px de silueta (mata la orla clara del recorte) y suaviza el alfa con un box 3x3. */
function featherAlpha(data, w, h, ch) {
  const a = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) a[i] = data[i * ch + 3];

  const eroded = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!a[i]) continue;
      const edge =
        (x > 0 && !a[i - 1]) || (x < w - 1 && !a[i + 1]) ||
        (y > 0 && !a[i - w]) || (y < h - 1 && !a[i + w]);
      eroded[i] = edge ? 0 : a[i];
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let sum = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          sum += eroded[ny * w + nx]; n++;
        }
      }
      data[(y * w + x) * ch + 3] = Math.round(sum / n);
    }
  }
}

/** Primera fila con silueta: solo para informar de dónde acaba quedando la coronilla. */
function crownY(data, w, h, ch) {
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) if (data[(y * w + x) * ch + 3] > 140) return y;
  }
  return 0;
}

async function normalise(job) {
  const { data, info } = await sharp(`${SRC}/${job.archivo}`)
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: ch } = info;

  if (job.fondoPlano) {
    const mask = floodBackground(data, w, h, ch, 209, 6);
    for (let i = 0; i < w * h; i++) if (mask[i]) data[i * ch + 3] = 0;
  }
  featherAlpha(data, w, h, ch);

  const scale = EYE_CHIN / (job.mentonY - job.ojosY);
  const sw = Math.round(w * scale), sh = Math.round(h * scale);
  const scaled = await sharp(data, { raw: { width: w, height: h, channels: ch } })
    .resize(sw, sh).png().toBuffer();

  // Mandan los ojos: se llevan al centro horizontal y a EYE_Y. Lo que sobresale se
  // recorta antes de componer, porque sharp exige que la capa quepa en el lienzo.
  const left = Math.round(FRAME_W / 2 - job.ojosX * scale);
  const top = Math.round(EYE_Y - job.ojosY * scale);
  const cropX = Math.max(0, -left), cropY = Math.max(0, -top);
  const cropW = Math.min(sw - cropX, FRAME_W - Math.max(0, left));
  const cropH = Math.min(sh - cropY, FRAME_H - Math.max(0, top));
  const layer = await sharp(scaled)
    .extract({ left: cropX, top: cropY, width: cropW, height: cropH })
    .png().toBuffer();

  const buffer = await sharp({
    create: { width: FRAME_W, height: FRAME_H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: layer, left: Math.max(0, left), top: Math.max(0, top) }])
    .png().toBuffer();

  const { data: out, info: oi } = await sharp(buffer).raw().toBuffer({ resolveWithObject: true });
  const bottom = top + sh;

  return {
    // La foto tiene que sangrar por abajo: si no llega, el sujeto flota sobre la tarjeta.
    log:
      `${job.slug}: escala ${scale.toFixed(3)} · coronilla y=${crownY(out, oi.width, oi.height, oi.channels)}` +
      (bottom < FRAME_H ? ` · ⚠ la foto acaba en y=${bottom}, no sangra por abajo` : ''),
    buffer,
  };
}

/** Copia de cada original con una regla encima, para tomar ojosY / ojosX / mentonY. */
async function reglas() {
  const dir = `${SRC}/_reglas`;
  fs.mkdirSync(dir, { recursive: true });
  for (const job of jobs) {
    const meta = await sharp(`${SRC}/${job.archivo}`).metadata();
    const view = 900 / meta.height;
    const vw = Math.round(meta.width * view), vh = 900;
    let svg = `<svg width="${vw}" height="${vh}">`;
    for (let y = 0; y < vh; y += 20) {
      svg += `<line x1="0" y1="${y}" x2="${vw}" y2="${y}" stroke="red" stroke-width="1" opacity="0.45"/>`;
      svg += `<text x="3" y="${y - 3}" fill="yellow" font-size="12">${Math.round(y / view)}</text>`;
    }
    for (let x = 0; x < vw; x += 40) {
      svg += `<line x1="${x}" y1="0" x2="${x}" y2="${vh}" stroke="cyan" stroke-width="1" opacity="0.25"/>`;
      svg += `<text x="${x + 2}" y="${vh - 4}" fill="cyan" font-size="12">${Math.round(x / view)}</text>`;
    }
    svg += '</svg>';
    await sharp(`${SRC}/${job.archivo}`)
      .resize(vw, vh)
      .composite([{ input: Buffer.from(svg) }])
      .png()
      .toFile(`${dir}/${job.slug}.png`);
  }
  console.log(`Reglas en ${dir} (los números son píxeles del original).`);
}

(async () => {
  if (process.argv.includes('--reglas')) return reglas();

  fs.mkdirSync(DEST, { recursive: true });
  for (const job of jobs) {
    const r = await normalise(job);
    console.log(r.log);
    await sharp(r.buffer)
      .webp({ quality: 92, alphaQuality: 100, effort: 6 })
      .toFile(`${DEST}/${job.slug}.webp`);
  }
  console.log(
    fs.readdirSync(DEST)
      .map((f) => `${f} ${(fs.statSync(`${DEST}/${f}`).size / 1024).toFixed(0)} KB`)
      .join('\n'),
  );
})();
