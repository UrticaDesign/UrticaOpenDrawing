// tools/pack-traced.mjs
// Strekene i de sporede tegningene ligger pakket i core/<mappe>/<motiv>.bin (core/strokePack.js), omtrent en tredel så store.
//   node tools/pack-traced.mjs            pakker nye core/<mappe>/<motiv>.js og tar bort .js-filen
//   node tools/pack-traced.mjs --unpack=core/birds/tufted.bin [--out=<mappe>]   lager .js-filen igjen, til arbeid med sporingen
//   node tools/pack-traced.mjs --check    pakker ut alle filene og ser at innholdet er det som ble pakket
// Hver fil pakkes ut igjen og sammenlignes før den skrives. Kommentarene øverst i .js-filene (hvor skanningen kommer fra)
// og en kode av innholdet står i edition/strokes.json.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';
import { packStrokes, unpackStrokes } from '../edition/strokePack.js';
import { ownFolders } from '../edition/own.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIST = path.join(root, 'edition/strokes.json');
export const PACKED = ['birds', 'jellyfishPlates', 'insects', 'mammals', 'leafPlates', 'plantPlates', 'shellPlates', 'plates', 'seaPlates', 'skeletonPlates', 'carvingPlates', 'rockPlates', ...ownFolders];
export const codeOf = (data) => crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0, 16);

/** Leser en datafil: kommentarene øverst og verdien etter `export default`. Null når filen ikke er en slik datafil. */
export async function readData(text) {
  const at = text.search(/^export default /m);
  if (at < 0) return null;
  const { default: data } = await import('data:text/javascript;base64,' + Buffer.from(text.slice(at)).toString('base64'));
  return { head: text.slice(0, at).trim(), data };
}
/** Tekst → { bytes, head, code }. Stopper hvis innholdet ikke kommer helt likt tilbake. */
export async function packFile(name, text) {
  const file = await readData(text);
  if (!file) throw new Error(`${name}: fant ikke «export default»`);
  const bytes = packStrokes(file.data);
  if (!isDeepStrictEqual(unpackStrokes(bytes), file.data)) throw new Error(`${name}: utpakkingen ga ikke det samme tilbake`);
  return { bytes, head: file.head, code: codeOf(file.data) };
}
export const readList = () => (fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, 'utf8')) : {});
export const writeList = (list) => fs.writeFileSync(LIST, JSON.stringify(Object.fromEntries(Object.entries(list).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1) + '\n');

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const list = readList();
  const files = (end) => PACKED.flatMap((d) => (fs.existsSync(path.join(root, 'core', d)) ? fs.readdirSync(path.join(root, 'core', d)).filter((f) => f.endsWith(end)).map((f) => `${d}/${f.slice(0, -end.length)}`) : []));
  if (arg('unpack')) {
    const name = arg('unpack').replace(/^core\//, '').replace(/\.bin$/, '');
    const dir = path.resolve(arg('out') ?? path.join(root, 'core', path.dirname(name)));
    fs.mkdirSync(dir, { recursive: true });
    const to = path.join(dir, path.basename(name) + '.js');
    fs.writeFileSync(to, `${list[name]?.head ?? ''}\nexport default ${JSON.stringify(unpackStrokes(fs.readFileSync(path.join(root, 'core', name + '.bin'))))};\n`.trimStart());
    console.log('Skrev', to);
  } else if (process.argv.includes('--check')) {
    const names = files('.bin');
    for (const n of names) if (codeOf(unpackStrokes(fs.readFileSync(path.join(root, 'core', n + '.bin')))) !== list[n]?.code) throw new Error(`${n}: innholdet er ikke det som ble pakket`);
    console.log(`${names.length} motiver er like etter utpakking`);
  } else {
    for (const n of files('.js')) {
      const js = path.join(root, 'core', n + '.js');
      const { bytes, head, code } = await packFile(n, fs.readFileSync(js, 'utf8'));
      fs.writeFileSync(path.join(root, 'core', n + '.bin'), bytes);
      fs.rmSync(js);
      list[n] = { head, code };
      console.log(n, bytes.length);
    }
    writeList(list);
  }
}
