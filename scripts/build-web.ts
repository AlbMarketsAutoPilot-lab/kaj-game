// Builds dist/kaj.html: one self-contained file (script, styles, poster, background art, font and sounds inlined).
// It opens straight from disk, with no server: npm run build
import { build } from 'esbuild';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const read = (p: string) => readFileSync(new URL(p, root));
const dataUri = (p: string, type = 'image/webp') => `data:${type};base64,${read(p).toString('base64')}`;

const result = await build({
  // fileURLToPath, not .pathname: on Windows (the Windows app build) .pathname gives "/D:/...".
  entryPoints: [fileURLToPath(new URL('src/web/main.ts', root))],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  write: false,
});

const css = read('web/style.css')
  .toString()
  .replace('BG_LANDSCAPE', dataUri('assets/art/background.webp'))
  .replace('FONT_CINZEL', dataUri('assets/fonts/cinzel-700.woff2', 'font/woff2'));
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

// Flags for the challenges (task 12), as data URIs keyed by country code.
const flags = Object.fromEntries(
  readdirSync(new URL('assets/flags/', root))
    .filter((f) => f.endsWith('.svg'))
    .map((f) => [f.slice(0, -4), `data:image/svg+xml;base64,${read(`assets/flags/${f}`).toString('base64')}`]),
);

// Wonder posters (task M6) and the postcard pictures of the big countries' parts, as SVG text keyed by area id.
const wonders = Object.fromEntries(
  ['wonders', 'postcards'].flatMap((dir) => readdirSync(new URL(`assets/${dir}/`, root))
    .filter((f) => f.endsWith('.svg'))
    .map((f) => [f.slice(0, -4), read(`assets/${dir}/${f}`).toString()])),
);

// Sounds (task 14C), as data URIs keyed by file name.
const sounds = Object.fromEntries(
  readdirSync(new URL('assets/sounds/', root))
    .filter((f) => f.endsWith('.mp3'))
    .map((f) => [f.slice(0, -4), dataUri(`assets/sounds/${f}`, 'audio/mpeg')]),
);

// The privacy and copyright pages (task 15), shown inside the app: the app opens no outside address.
const page = (p: string) => read(p).toString().split('<main>')[1].split('</main>')[0];
const legal = { privacy: page('web/privacy.html'), copyright: page('web/copyright.html') };

const html = read('web/index.html')
  .toString()
  .replace('/*STYLE*/', () => css)
  .replace('/*FLAGS*/', () => JSON.stringify(flags))
  .replace('/*SOUNDS*/', () => JSON.stringify(sounds))
  .replace('/*WONDERS*/', () => JSON.stringify(wonders).replace(/<\/script/gi, '<\\/script'))
  .replace('/*LEGAL*/', () => JSON.stringify(legal).replace(/<\/script/gi, '<\\/script'))
  .replace('/*POSTER*/', () => dataUri('assets/art/poster.webp'))
  // Step 2.11: Kris Ann's 8 card pictures (owner's art), keyed by card id.
  .replace('/*KRISANN*/', () => JSON.stringify(Object.fromEntries(readdirSync(new URL('assets/krisann/', root)).filter((f) => f.endsWith('.webp')).map((f) => [f.slice(0, -5), dataUri(`assets/krisann/${f}`)]))))
  .replace('/*SCRIPT*/', () => js);

mkdirSync(new URL('dist/', root), { recursive: true });
writeFileSync(new URL('dist/kaj.html', root), html);
console.log(`dist/kaj.html: ${Math.round(html.length / 1024)} KB`);
