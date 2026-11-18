/**
 * Normaliza los logos de clientes: recorta el aire sobrante y los reescala a un
 * mismo peso óptico, para que la franja de /nosotros no dependa de ajustes sueltos.
 *
 *   node scripts/normalizar-logos.mjs
 *
 * Entrada: docs/referencias/Logos.
 * Salida:  src/assets/images/clientes/*.webp — lienzos de 400x170.
 *
 * Para añadir una marca, mete el archivo en FILES con su slug y dala de alta en
 * src/data/clients.ts.
 */

import sharp from 'sharp';
import fs from 'node:fs';
const SRC = 'docs/referencias/Logos';
const DEST = 'src/assets/images/clientes';

// Todos los logos originales llegan en lienzos de 678x439 con el dibujo a escalas muy
// distintas. Se recortan al contenido y se reescalan a un "peso óptico" común (área
// equivalente), con topes de ancho y alto para que ninguno desborde su hueco.
const BOX_W = 400, BOX_H = 170;
const TARGET_AREA = 26000;

const FILES = {
  matriz: 'Matriz.png',
  blacksoil: 'Blacksoil-31.png',
  'estado-natural': 'EstadoNatural-31.png',
  futurus: 'Futurus-31.png',
  juntamas: 'Juntamas-31.png',
  lisman: 'Lisman-31.png',
  'superior-trading': 'Superior-31.png',
  spl: 'spl.png',
  jamon: 'jamon.png',
};

(async () => {
  fs.mkdirSync(DEST, { recursive: true });
  const slugs = Object.keys(FILES);

  for (let i = 0; i < slugs.length; i++) {
    const slug = slugs[i];
    const trimmed = await sharp(SRC + '/' + FILES[slug])
      .ensureAlpha()
      .trim({ threshold: 1 })
      .toBuffer({ resolveWithObject: true });

    const { width: w, height: h } = trimmed.info;
    const scale = Math.min(Math.sqrt(TARGET_AREA / (w * h)), BOX_W / w, BOX_H / h);
    const tw = Math.round(w * scale), th = Math.round(h * scale);

    const buffer = await sharp({
      create: { width: BOX_W, height: BOX_H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
    })
      .composite([{
        input: await sharp(trimmed.data).resize(tw, th).png().toBuffer(),
        left: Math.round((BOX_W - tw) / 2),
        top: Math.round((BOX_H - th) / 2),
      }])
      .png()
      .toBuffer();

    await sharp(buffer).webp({ quality: 95, alphaQuality: 100, effort: 6 }).toFile(DEST + '/' + slug + '.webp');
    console.log(slug + ': ' + w + 'x' + h + ' → ' + tw + 'x' + th);
  }

  console.log(fs.readdirSync(DEST).map((f) => f + ' ' + (fs.statSync(DEST + '/' + f).size / 1024).toFixed(0) + ' KB').join('\n'));
})();
