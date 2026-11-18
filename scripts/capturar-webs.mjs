/**
 * Captura de webs en vivo para el portafolio.
 *
 * Abre cada web con Chrome, la recorre para que carguen las imágenes perezosas y las animaciones de
 * entrada, quita los avisos de cookies y las barras fijas, y guarda UNA imagen continua y nítida de la
 * página (se capta en tramos a 2x y se cose, porque Chrome no deja hacer capturas de más de ~16.000 px).
 *
 * Uso:
 *   node scripts/capturar-webs.mjs                 # todas las de scripts/webs-portafolio.json
 *   node scripts/capturar-webs.mjs ecovida spl     # solo esas
 *   node scripts/capturar-webs.mjs --probar https://ejemplo.com   # prueba suelta, sin tocar el proyecto
 *
 * Salida: src/assets/images/portafolio/<slug>-web.webp (o, con --probar, ./captura-prueba.webp).
 * Chrome: usa CHROME_PATH o busca el de Windows/macOS/Linux más habitual.
 */
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'src/assets/images/portafolio');
const MANIFEST = path.join(import.meta.dirname, 'webs-portafolio.json');

const ANCHO = 1440; // ancho de pantalla de escritorio
const ESCALA = 2; // nitidez de la captura (pantalla retina)
const TRAMO = 1600; // alto de cada tramo, en píxeles CSS
const ANCHO_FINAL = 1600; // ancho del archivo final: con 2x deja la altura por debajo del límite de 16.383 px del webp

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && fs.existsSync(p));

if (!CHROME) {
  console.error('No encuentro Chrome. Define CHROME_PATH con la ruta del ejecutable.');
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Prepara la página para que se vea como la vería una persona: todo cargado, nada flotando encima */
async function preparar(page) {
  // Recorre la página para disparar la carga perezosa y los «aparecer al hacer scroll»
  const alto = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < alto; y += 600) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await sleep(140);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(600);

  await page.addStyleTag({
    content: `
      *, *::before, *::after { animation-delay: 0s !important; animation-duration: 0s !important; transition: none !important; scroll-behavior: auto !important; }
      /* Avisos de cookies y ventanas de chat/consentimiento habituales */
      [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], [id*="cmplz" i], [class*="cmplz" i],
      [id*="gdpr" i], [class*="gdpr" i], .pum-overlay, #onetrust-consent-sdk, #CybotCookiebotDialog { display: none !important; }
      /* Elementor deja invisible lo que aún no ha «entrado» */
      .elementor-invisible { visibility: visible !important; opacity: 1 !important; transform: none !important; }
    `,
  });

  // Barras fijas o pegajosas: que aparezcan una sola vez, arriba, y no repetidas en cada tramo
  await page.evaluate(() => {
    document.querySelectorAll('*').forEach((el) => {
      const pos = getComputedStyle(el).position;
      if (pos === 'fixed') {
        // Un botón flotante (chat, accesibilidad, WhatsApp) no es parte de la página: fuera. Una barra, se queda arriba.
        const r = el.getBoundingClientRect();
        if (r.width < 220 && r.height < 220) el.style.setProperty('display', 'none', 'important');
        else el.style.setProperty('position', 'absolute', 'important');
      } else if (pos === 'sticky') el.style.position = 'relative';
    });
  });
  await sleep(400);
}

/** Alto de captura: si la web es más larga que `max`, corta por el final de la última sección que cabe */
async function altoDeCorte(page, max) {
  return page.evaluate((limite) => {
    const total = Math.ceil(document.documentElement.scrollHeight);
    if (!limite || total <= limite) return total;
    const bordes = [...document.querySelectorAll('body > *, main > *, section, footer')]
      .map((el) => Math.round(el.getBoundingClientRect().bottom + window.scrollY))
      .filter((b) => b <= limite && b > limite * 0.6);
    return bordes.length ? Math.max(...bordes) : limite;
  }, max);
}

async function capturar({ url, alto: max }, destino) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: ANCHO, height: 900, deviceScaleFactor: ESCALA });
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 90000 });
    await preparar(page);

    const corte = await altoDeCorte(page, max);
    const total = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
    const piezas = [];
    for (let y = 0; y < corte; y += TRAMO) {
      const h = Math.min(TRAMO, corte - y);
      const buffer = await page.screenshot({ clip: { x: 0, y, width: ANCHO, height: h }, captureBeyondViewport: true, type: 'png' });
      piezas.push({ input: buffer, top: y * ESCALA });
    }

    const lienzo = sharp({ create: { width: ANCHO * ESCALA, height: corte * ESCALA, channels: 3, background: '#ffffff' } });
    const unido = await lienzo.composite(piezas.map((p) => ({ input: p.input, left: 0, top: p.top }))).png().toBuffer();
    const info = await sharp(unido).resize({ width: ANCHO_FINAL }).webp({ quality: 82 }).toFile(destino);
    return { total, corte, ancho: info.width, alto: info.height, kb: Math.round(info.size / 1024) };
  } finally {
    await browser.close();
  }
}

const args = process.argv.slice(2);

if (args[0] === '--probar') {
  const destino = path.resolve('captura-prueba.webp');
  const r = await capturar({ url: args[1], alto: Number(args[2]) || 9000 }, destino);
  console.log(`${args[1]} → ${destino}\n  página: ${r.total}px · capturado: ${r.corte}px · archivo: ${r.ancho}x${r.alto} · ${r.kb} KB`);
} else {
  const webs = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const slugs = args.length ? args : Object.keys(webs);
  fs.mkdirSync(OUT, { recursive: true });

  for (const slug of slugs) {
    const web = webs[slug];
    if (!web?.url) {
      console.log(`· ${slug}: sin URL en ${path.basename(MANIFEST)}, la salto`);
      continue;
    }
    try {
      const r = await capturar(web, path.join(OUT, `${slug}-web.webp`));
      console.log(`✓ ${slug}: página ${r.total}px · capturado ${r.corte}px · ${r.ancho}x${r.alto} · ${r.kb} KB`);
    } catch (error) {
      console.log(`✗ ${slug}: ${error.message}`);
    }
  }
}
