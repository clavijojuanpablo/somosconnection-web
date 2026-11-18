/**
 * Prepara los reels del portafolio de IA para la web.
 *
 * Los originales (docs/referencias/Portafolio IA Diego) pesan 554 MB y alguno es 4K en HEVC: no se
 * pueden servir. Este script deja cada uno en un MP4 de 720×1280 (H.264, AAC, `faststart` para que
 * empiece a sonar sin bajarlo entero) y saca una portada.
 *
 * Uso:
 *   node scripts/preparar-videos.mjs                  # todos los de scripts/videos-ia.json que falten
 *   node scripts/preparar-videos.mjs colibri          # solo ese
 *   node scripts/preparar-videos.mjs --forzar         # rehace también los que ya existen
 *
 * Salida:
 *   public/video/ia/<slug>.mp4                   el vídeo comprimido
 *   src/assets/images/ia-videos/<slug>.jpg       la portada (Astro la optimiza a webp)
 *   src/data/ia-videos-meta.json                 duración y peso de cada uno
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ffmpeg from 'ffmpeg-static';
import ffprobe from 'ffprobe-static';

const ROOT = path.resolve(import.meta.dirname, '..');
const ORIGINALES = path.join(ROOT, 'docs/referencias/Portafolio IA Diego');
const VIDEOS = path.join(ROOT, 'public/video/ia');
const PORTADAS = path.join(ROOT, 'src/assets/images/ia-videos');
const META = path.join(ROOT, 'src/data/ia-videos-meta.json');
const MANIFIESTO = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'videos-ia.json'), 'utf8'));

const args = process.argv.slice(2);
const forzar = args.includes('--forzar');
const slugs = args.filter((a) => !a.startsWith('--'));
const lista = slugs.length ? slugs : Object.keys(MANIFIESTO).filter((s) => !s.startsWith('_'));

fs.mkdirSync(VIDEOS, { recursive: true });
fs.mkdirSync(PORTADAS, { recursive: true });
const meta = fs.existsSync(META) ? JSON.parse(fs.readFileSync(META, 'utf8')) : {};

const duracion = (file) =>
  Number(JSON.parse(execFileSync(ffprobe.path, ['-v', 'error', '-print_format', 'json', '-show_format', file]).toString()).format.duration);

for (const slug of lista) {
  const item = MANIFIESTO[slug];
  if (!item) {
    console.log(`· ${slug}: no está en videos-ia.json`);
    continue;
  }
  const origen = path.join(ORIGINALES, item.file);
  const salida = path.join(VIDEOS, `${slug}.mp4`);
  const portada = path.join(PORTADAS, `${slug}.jpg`);

  if (!fs.existsSync(origen)) {
    console.log(`✗ ${slug}: no encuentro ${item.file}`);
    continue;
  }

  const t0 = Date.now();
  if (forzar || !fs.existsSync(salida)) {
    execFileSync(ffmpeg, [
      '-y', '-v', 'error', '-i', origen,
      '-vf', 'scale=720:1280:flags=lanczos',
      '-c:v', 'libx264', '-crf', '28', '-preset', 'medium', '-profile:v', 'main', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '96k', '-ac', '2',
      '-movflags', '+faststart',
      salida,
    ]);
  }
  if (forzar || !fs.existsSync(portada)) {
    execFileSync(ffmpeg, ['-y', '-v', 'error', '-ss', String(item.posterAt ?? 3), '-i', origen, '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '3', portada]);
  }

  meta[slug] = { duration: Math.round(duracion(salida)), mb: Number((fs.statSync(salida).size / 1048576).toFixed(1)) };
  fs.writeFileSync(META, JSON.stringify(meta, null, 2) + '\n');
  console.log(`✓ ${slug}: ${meta[slug].mb} MB · ${meta[slug].duration}s · ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}

const total = Object.values(meta).reduce((s, m) => s + m.mb, 0);
console.log(`\nTotal publicado: ${total.toFixed(1)} MB en ${Object.keys(meta).length} vídeos`);
