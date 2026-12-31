// tools/sync-engine.mjs
// Henter motoren og tegningene fra UrticaOpenPlot og setter dem sammen til UrticaOpenDrawing.
//   node tools/sync-engine.mjs --from=../UrticaOpenPlot
// Alt som kopieres, står i edition/engine.json sammen med utgaven det kom fra. Egne valg står i edition/config.mjs, og
// tegninger som bare finnes her, i edition/own/ (forklart i edition/own.mjs). Verktøyene til tegningene som ble tatt ut av
// UrticaOpenPlot 31. desember 2026, ligger i edition/base/ (forklart i LESMEG.md der). Strekene, originalbildene og bildene i
// velgeren finnes bare her, og blir stående.
// Hver tilpasning under må treffe nøyaktig. Er noe endret i UrticaOpenPlot, stopper skriptet og sier hvilken det gjelder.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { NAME, SISTER, TOOLS as FROM_PLOT, HELPERS, NOT_HERE, GROUPS as BASE_GROUPS, THEMES as BASE_THEMES, THEME_INFO, TEXTS, DESCRIPTIONS, WORDS, RELABEL, OFFLINE_MB } from '../edition/config.mjs';
import { OVERLAY, ownFile, ownFolders, withOwnTools, withOwnGroups, ownCode, ownTexts } from '../edition/own.mjs';
import { packFile, readData, codeOf, readList, writeList } from './pack-traced.mjs';
import { cleanPlate, FOLDERS as CLEANED } from './clean-traces.mjs';
import { unpackStrokes } from '../edition/strokePack.js';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const from = path.resolve(process.argv.find((a) => a.startsWith('--from='))?.slice(7) ?? '../UrticaOpenPlot');
if (!fs.existsSync(path.join(from, 'sketch.js'))) throw new Error(`Fant ikke ${SISTER} i ${from}. Bruk --from=<mappe>`);
const git = (...a) => execFileSync('git', ['-C', from, ...a], { encoding: 'utf8' }).trim();
const engine = path.join(root, 'edition/engine.json');
const before = fs.existsSync(engine) ? JSON.parse(fs.readFileSync(engine, 'utf8')).files : [];
const based = (f) => fs.existsSync(path.join(root, 'edition/base', f));
const picture = (f) => /^(assets\/(plates|variants)|docs\/guide\/thumbs)\//.test(f);
/** Bildene til tegningene eies her: de ligger i repoet fra før og kopieres ikke fra UrticaOpenPlot. */
const keptPicture = (f) => picture(f) && !HELPERS.includes(path.parse(f).name) && before.includes(f) && fs.existsSync(path.join(root, f));
// Egne filer (edition/own.mjs) går først, så dem i edition/base/, og så dem i UrticaOpenPlot
const where = (f) => path.join(...(OVERLAY.includes(f) ? [root, 'edition/own'] : ownFile(f) || keptPicture(f) ? [root] : based(f) ? [root, 'edition/base'] : [from]), f);
const src = (f) => fs.readFileSync(where(f), 'utf8');
const has = (f) => fs.existsSync(where(f));
const TOOLS = withOwnTools(FROM_PLOT);
const [GROUPS, THEMES] = withOwnGroups(BASE_GROUPS, BASE_THEMES);
TEXTS.push(...ownTexts());

const out = new Map(); // fil -> innhold (tekst eller Buffer)
/** Bytter ut nøyaktig ett sted. */
function patch(file, find, to) {
  const s = out.get(file);
  const n = typeof find === 'string' ? s.split(find).length - 1 : [...s.matchAll(new RegExp(find.source, find.flags.includes('g') ? find.flags : find.flags + 'g'))].length;
  if (n !== 1) throw new Error(`${file}: tilpasningen traff ${n} steder, ventet 1: ${String(find).slice(0, 90)}`);
  out.set(file, s.replace(find, typeof to === 'function' ? to : () => to));
}

// 1. Verktøyene som skal være med
const indexSrc = src('generators/index.js');
const imported = [...indexSrc.matchAll(/^import \* as (\w+) from '\.\/(\w+)\.js';$/gm)].map((m) => m[1]);
const tools = Object.keys(TOOLS).filter((id) => {
  if (imported.includes(id) || ownFile(`generators/${id}.js`) || based(`generators/${id}.js`)) return true;
  if (!TOOLS[id].optional) throw new Error(`Verktøyet ${id} finnes ikke i ${SISTER}`);
  return false;
});
const kept = [...tools, ...HELPERS];
for (const id of imported) {
  if (!kept.includes(id) && !(id in NOT_HERE) && /\btraced:/.test(src(`generators/${id}.js`))) console.warn(`OBS: ${id} har sporede tegninger, men står ikke i edition/config.mjs`);
}

// 2. Filene programmet bruker, funnet ved å følge import fra start
const FOLDERS = new Set();
function follow(f) {
  if (out.has(f)) return;
  let s = src(f);
  if (f === 'generators/index.js') {
    s = s.replace(/^import \* as (\w+) from '\.\/\w+\.js';\n/gm, (line, id) => (kept.includes(id) ? line : ''));
    const mine = kept.filter((id) => !imported.includes(id));
    s = s.replace(/(?:^import \* as \w+ from '\.\/\w+\.js';\n)+/m, (list) => list + mine.map((id) => `import * as ${id} from './${id}.js';\n`).join(''));
    s = s.replace(/^export const GENERATORS = \[.*\];$/m, () => {
      const rules = tools.filter((id) => TOOLS[id].key || TOOLS[id].fixed).map((id) => `  ${id}: { key: ${JSON.stringify(TOOLS[id].key)}, keep: ${TOOLS[id].keep}, fixed: ${JSON.stringify(TOOLS[id].fixed)} },`);
      return `const RULES = {\n${rules.join('\n')}\n};\nexport const GENERATORS = [${kept.join(', ')}].map((g) => onlyTraced(g, RULES[g.meta.id]));\nfitRecipes(DICE_RECIPES, GENERATORS, RULES);`;
    });
    s = s.replace("import { NAMES } from './catalog.js';", "import { NAMES } from './catalog.js';\nimport { onlyTraced, fitRecipes } from './edition.js';\nimport { DICE_RECIPES } from '../core/diceRecipes.js';");
    if (!s.includes('onlyTraced(g') || !s.includes("from './edition.js'")) throw new Error('generators/index.js har fått en ny form');
  }
  out.set(f, s);
  for (const m of s.matchAll(/(?:^|\n)\s*(?:import|export)\s[^;]*?from\s+'(\.[^']+)'|(?:^|\n)import\s+'(\.[^']+)'/g)) {
    const t = path.posix.join(path.posix.dirname(f), m[1] || m[2]);
    if (/^core\/(carvingPlates|rockPlates)\//.test(t) && !has(t)) continue; // strekene ligger pakket her, se 8
    if (t !== 'generators/edition.js') follow(t);
  }
}
follow('sketch.js');
follow('core/worker.js');
out.set('generators/edition.js', fs.readFileSync(path.join(root, 'edition/edition.js'), 'utf8'));
// Mappene med sporede streker, og bare motivene som hører til verktøyene her
const traced = [...out.get('core/tracedData.js').matchAll(/^ {2}(\w+): \(id\) => import\(/gm)].map((m) => m[1]);
for (const folder of traced) {
  if (kept.some((id) => out.get(`generators/${id}.js`).includes(`folder: '${folder}'`))) FOLDERS.add(folder);
  else patch('core/tracedData.js', new RegExp(`^ {2}${folder}: .*\\n`, 'm'), '');
}
const all = (dir, ok = () => true) => {
  const extra = [...OVERLAY, ...before.filter(keptPicture)].filter((f) => f.startsWith(dir + '/')).map((f) => f.slice(dir.length + 1));
  const there = fs.existsSync(path.join(from, dir)) ? fs.readdirSync(path.join(from, dir), { recursive: true }).map((x) => x.split(path.sep).join('/')) : [];
  for (const f of [...new Set([...there, ...extra])].sort()) {
    const rel = `${dir}/${f}`;
    if (ownFile(rel) || fs.statSync(where(rel)).isDirectory() || !ok(rel)) continue;
    if (!out.has(rel)) out.set(rel, /\.(js|mjs|json|css|html|txt|md|sh|bat|command|webmanifest)$/.test(rel) ? src(rel) : fs.readFileSync(where(rel)));
  }
};
for (const f of ownFolders) FOLDERS.add(f);
for (const f of FOLDERS) all(`core/${f}`);
all('vendor');
all('LICENSES');
all('assets/plates');
all('assets/variants', (f) => kept.includes(path.basename(f, '.webp')));
all('docs/guide/thumbs', (f) => kept.includes(path.parse(f).name));
all('tools/offline-install');
for (const f of fs.readdirSync(path.join(root, 'edition/thumbs'))) out.set(`docs/guide/thumbs/${f}`, fs.readFileSync(path.join(root, 'edition/thumbs', f)));
// Egne ark med små bilder, der motivene ser annerledes ut her. items.json sier hvilke varianter arket viser
const ownSheets = JSON.parse(fs.readFileSync(path.join(root, 'edition/variants/items.json'), 'utf8'));
const { VARIANT_THUMBS } = await import(pathToFileURL(path.join(root, 'core/variantThumbs.js')).href);
for (const [id, items] of Object.entries(ownSheets)) {
  if (JSON.stringify(VARIANT_THUMBS[id]?.items) === JSON.stringify(items)) out.set(`assets/variants/${id}.webp`, fs.readFileSync(path.join(root, 'edition/variants', `${id}.webp`)));
  else console.warn(`${id}: variantene er endret. Lag arket i edition/variants på nytt (tools/build-guide-images.mjs variants only=${id})`);
}
for (const f of ['index.html', 'style.css', 'feedback.config.js', 'manifest.webmanifest', 'LICENSE', 'tools/csp.mjs', 'tools/build-sw.mjs', 'tools/build-offline.mjs', 'tools/build-guide.mjs', 'tools/build-guide-images.mjs', 'tools/offline-unpack.js', '.github/workflows/nettside.yml', 'tests/offline.test.js', 'tests/offlineFile.js', 'tests/tracedAll.js', 'tests/i18n.test.js', 'tests/insects.test.js', 'tests/guide.test.js'])
  if (has(f)) out.set(f, src(f));
// Tekstene som bare tegningene bruker, og som ikke finnes i UrticaOpenPlot lenger
const LANG_FILES = ['i18n/keys.js', 'i18n/da.js', 'i18n/en.js', 'i18n/sv.js', 'i18n/de.js'];
{
  const known = out.get('i18n/keys.js');
  const rows = JSON.parse(fs.readFileSync(path.join(root, 'edition/base/texts.json'), 'utf8')).filter(([nb]) => !known.includes(`\n${JSON.stringify(nb)},`));
  LANG_FILES.forEach((f, i) => patch(f, /\n\];\s*$/, () => '\n' + rows.map((r) => JSON.stringify(r[i]) + ',\n').join('') + '];\n'));
}
if (has('assets/urtica-design-logo.png')) out.set('assets/urtica-design-logo.png', fs.readFileSync(path.join(from, 'assets/urtica-design-logo.png')));

// 3. Navnet, og et eget lager i nettleseren. Begge programmene ligger på samme adresse (urticadesign.github.io), så like
//    navn ville blandet oppsettene, og det ene programmet ville slettet filene til det andre
for (const [f, s] of out) {
  if (typeof s !== 'string' || f.startsWith('vendor/') || f.startsWith('LICENSE')) continue;
  out.set(
    f,
    s
      .replaceAll(SISTER, NAME)
      .replaceAll(SISTER.toUpperCase(), NAME.toUpperCase())
      .replaceAll('Urtica<span>OpenPlot</span>', 'Urtica<span>OpenDrawing</span>')
      .replace(/'(?:penplotter-generator|urtica-openplot):/g, "'urtica-opendrawing:")
      .replace(/'penplotter-(lang|theme|uilevel|stage-size)'/g, "'urtica-opendrawing-$1'")
      .replace(/(['"`])urtica-openplot-/g, '$1urtica-opendrawing-')
  );
}
// Ordene som er annerledes her
for (const [old, now] of WORDS) {
  LANG_FILES.forEach((f, i) => {
    if (!out.get(f).includes(old[i])) throw new Error(`${f}: fant ikke «${old[i]}»`);
    out.set(f, out.get(f).replaceAll(old[i], now[i]));
  });
  for (const [f, s] of out) if (typeof s === 'string' && !LANG_FILES.includes(f) && /\.(js|html)$/.test(f) && !f.startsWith('vendor/')) out.set(f, s.replaceAll(old[0], now[0]));
}
patch('core/imageStore.js', "const DB = 'penplotter-generator'", "const DB = 'urtica-opendrawing'");
patch('core/localData.js', "['penplotter', 'urtica-openplot']", "['urtica-opendrawing']");

// 4. Katalogen
const js = (v) => JSON.stringify(v, null, 2);
const groups = GROUPS.map(([n, ids]) => [n, ids.filter((id) => kept.includes(id))]).filter(([, ids]) => ids.length);
const placed = groups.flatMap(([, ids]) => ids);
for (const id of kept) if (!placed.includes(id)) throw new Error(`${id} mangler i GROUPS`);
patch('generators/catalog.js', /^export const GROUPS = \[\n[\s\S]*?^\];/m, `export const GROUPS = ${js(groups)};`);
patch('generators/catalog.js', /^export const THEMES = \[\n[\s\S]*?^\];/m, `export const THEMES = ${js(THEMES)};`);
patch('generators/catalog.js', /^export const THEME_INFO = \{\n[\s\S]*?^\};/m, `export const THEME_INFO = ${js(THEME_INFO)};`);
for (const [id, texts] of Object.entries(DESCRIPTIONS)) {
  patch('generators/catalog.js', new RegExp(`(?<=^export const DESCRIPTIONS = [\\s\\S]*?^  ${id}: )'[^\\n]*'(?=,$)`, 'm'), `'${texts[0]}'`);
  TEXTS.push(texts);
}
for (const [f, code] of Object.entries(ownCode())) out.set(f, out.get(f) + code);
// Bildene i velgeren av egne valg er laget her (tools/build-guide-images.mjs variants missing), så listen over dem beholdes
const VT = 'core/variantThumbs.js';
if (fs.existsSync(path.join(root, VT))) {
  const rows = (s) => new Map([...s.matchAll(/^ {2}(\w+): \{.*\},$/gm)].map((m) => [m[1], m[0]]));
  const all = rows(out.get(VT));
  for (const [id, row] of rows(fs.readFileSync(path.join(root, VT), 'utf8'))) if (keptPicture(`assets/variants/${id}.webp`) || ownFile(`assets/variants/${id}.webp`) || OVERLAY.includes(`assets/variants/${id}.webp`)) all.set(id, row);
  for (const id of all.keys()) if (!kept.includes(id)) all.delete(id);
  patch(VT, /(?<=^export const VARIANT_THUMBS = \{\n)[\s\S]*?(?=^\};)/m, [...all.keys()].sort().map((id) => all.get(id) + '\n').join(''));
}

// 5. Programmet
patch('sketch.js', '\n  buildSeismicPanel();\n', '\n'); // seismografen er ikke med
patch('core/i18n.js', /^/, "import '../generators/firstVisit.js';\n");
out.set('generators/firstVisit.js', fs.readFileSync(path.join(root, 'edition/firstVisit.js'), 'utf8'));
patch('core/algoPicker.js', '    if (!pickImage) return;', '    return; // opplasting av bilder hører til i UrticaOpenPlot\n    if (!pickImage) return;');
patch('index.html', /offline-versjonen \(omtrent \d+ MB\)/, `offline-versjonen (omtrent ${OFFLINE_MB} MB)`);
const link = 'https://urticadesign.github.io/UrticaOpenPlot/';
if (out.get('index.html').includes('sister-link')) patch('index.html', / *<p class="muted sister-link">.*<\/p>\n/, ''); // lenken hit
patch('index.html', '\n        <details class="explain" id="about-algo">', `\n        <p class="muted sister-link">Mønstre, kart og foto til tegning finner du i <a href="${link}" target="_blank" rel="noopener" class="no-i18n">${SISTER}</a></p>\n        <details class="explain" id="about-algo">`);
patch('index.html', /(<meta name="claude:search" content=")[^"]*"/, (m, a) => `${a}Tegninger for penplotter, sporet strek for strek fra gamle bøker: fugler, planter, skjell, havdyr, pattedyr og skjeletter. Last ned plotteklar SVG i millimeter."`);
patch('index.html', /(<p class="muted credits-intro">)[^<]*(<\/p>)/, (m, a, b) => a + TEXTS.find(([t]) => t.startsWith('Tegningene er sporet'))[0] + b);
patch('manifest.webmanifest', /"description": "[^"]*"/, '"description": "Tegninger for penplotter, sporet strek for strek fra gamle bøker. Virker uten nett etter installasjon."');

// Dagens latinske navn i parentes etter navnet på det valgte språket, overalt der en art vises
const AP = 'core/algoPicker.js';
if (!out.get(AP).includes('export function speciesName')) {
  patch(AP, '\n// Disse trenger egne kartdata', `
/** «Hubro (Bubo bubo): sittende» → «Hubro (Bubo bubo)»: navnet på språket først, og det latinske i parentes. */
export function speciesName(name) {
  const [own, latin] = variantName(name);
  return latin ? \`\${own} (\${latin})\` : own;
}

// Disse trenger egne kartdata`);
  patch(AP, 'const [name, ...more] = variantName(tr(v.name));', 'const [name, latin, ...more] = variantName(tr(v.name));');
  patch(AP, "b.append(variantThumb(meta.id, v.id), el('strong', '', name));", "const strong = el('strong', '', name);\n    if (latin) strong.append(' ', el('span', 'latin', `(${latin})`));\n    b.append(variantThumb(meta.id, v.id), strong);");
  patch(AP, 'variantName(tr(v.name))[0])).join', 'speciesName(tr(v.name)))).join');
  patch('sketch.js', 'nodePath, variantName }', 'nodePath, speciesName }');
  patch('sketch.js', 'variant ? variantName(tr(variant.name))[0] : []', 'variant ? speciesName(tr(variant.name)) : []');
  patch('sketch.js', '    b.textContent = start.name;\n    b.addEventListener(\'click\', () => pickStart(gen, start));', '    b.textContent = startLatin(gen.meta, start);\n    b.addEventListener(\'click\', () => pickStart(gen, start));');
  patch('sketch.js', "import { variantSlug } from './core/moduleName.js';", "import { variantSlug } from './core/moduleName.js';\nimport { startLatin } from './core/latinNames.js';");
}
out.set('core/latinNames.js', out.get('core/latinNames.js') + `
/** Navnet på et utgangspunkt i «Kom i gang» med det latinske navnet på arten: «Hubro» → «Hubro (Bubo bubo)». */
export function startLatin(meta, start) {
  const d = meta.params.find((x) => (x.key === 'species' || x.key === 'motif') && x.labels);
  const latin = d && / \\(([A-Z][a-z]+(?: [a-z-]+)*)\\)/.exec(d.labels[start.params[d.key] ?? d.default] ?? '')?.[1];
  if (!latin) return start.name;
  KNOWN.add(latin);
  return addLatin(start.name, latin);
}
`);
if (!out.get('style.css').includes('strong .latin {')) out.set('style.css', out.get('style.css') + '\n.algo-pick-btn strong .latin { font-weight: 400; font-style: italic; }\n');

// 6. Egne tekster på fem språk
const NUM = /\d+(?:[.,]\d+)?/g; // tall skrives som # i språkfilene
{
  const lines = LANG_FILES.map((f) => out.get(f).split('\n'));
  const own = (l) => { try { return JSON.parse(l.trim().replace(/,$/, '')); } catch { return null; } };
  const rows = lines.map((f) => f.flatMap((l, n) => (typeof own(l) === 'string' ? [n] : [])));
  if (new Set(rows.map((r) => r.length)).size > 1) throw new Error('Språkfilene har ulikt antall tekster');
  for (const [old, now] of RELABEL) {
    const at = rows[0].findIndex((n) => own(lines[0][n]) === old.replace(NUM, '#'));
    if (at < 0) throw new Error(`RELABEL: fant ikke «${old}» i i18n/keys.js`);
    now.forEach((s, i) => { if (s) lines[i][rows[i][at]] = JSON.stringify(s.replace(NUM, '#')) + ','; });
    if (!now[0]) continue;
    const files = [...out].filter(([f, s]) => typeof s === 'string' && /^(generators|core)\/[\w]+\.js$/.test(f) && s.includes(`'${old}'`));
    if (!files.length) throw new Error(`RELABEL: fant ikke «${old}» i verktøyene`);
    for (const [f, s] of files) out.set(f, s.replaceAll(`'${old}'`, `'${now[0]}'`));
  }
  LANG_FILES.forEach((f, i) => out.set(f, lines[i].join('\n')));
}
['keys', 'da', 'en', 'sv', 'de'].forEach((lang, i) => {
  const f = `i18n/${lang}.js`;
  const known = out.get('i18n/keys.js');
  const once = TEXTS.filter(([nb], n) => TEXTS.findIndex((t) => t[0].replace(NUM, '#') === nb.replace(NUM, '#')) === n);
  const add = once.filter(([nb]) => i === 0 ? !known.includes(`\n${JSON.stringify(nb.replace(NUM, '#'))},`) : !TEXTS.skip?.has(nb));
  if (i === 0) TEXTS.skip = new Set(once.filter((t) => !add.includes(t)).map(([nb]) => nb));
  patch(f, /\n\];\s*$/, () => '\n' + add.map((t) => JSON.stringify(t[i].replace(NUM, '#')) + ',\n').join('') + '];\n');
});

// 7. Byggeverktøyene
patch('tools/build-sw.mjs', "fs.readdirSync(path.join(root, 'assets/maps'))", "(fs.existsSync(path.join(root, 'assets/maps')) ? fs.readdirSync(path.join(root, 'assets/maps')) : [])");
// Veiledningen: egne kilder og skjermbilder i edition/guide, samme byggeverktøy
const G = 'tools/build-guide.mjs';
patch(G, "const SRC = path.join(root, 'docs/guide');", "const SRC = path.join(root, 'edition/guide');");
patch(G, "path.join(SRC, 'thumbs', id + '.jpg')", "path.join(root, 'docs/guide/thumbs', id + '.jpg')");
patch(G, 'DATA_CREDITS.map(', "DATA_CREDITS.filter(([s]) => !/^(d3-celestial|Høydedata|Danmarks Højdemodel|Mapterhorn|PMTiles|Natural Earth|OpenStreetMap|Overture|IUCN|Mammal Diversity|Demolyden)/.test(s)).map(");
for (const [a, b] of [['Algoritme', 'Tegning'], ['Algorithm', 'Drawing'], ['Algoritm', 'Teckning'], ['Algorithmus', 'Zeichnung']]) out.set(G, out.get(G).replaceAll(`algo: '${a}'`, `algo: '${b}'`));
for (const [a, b] of [['Hva den gjør', 'Hva du får'], ['Hvad den gør', 'Hvad du får'], ['What it does', 'What you get'], ['Vad den gör', 'Vad du får'], ['Was er macht', 'Was du bekommst']]) patch(G, `what: '${a}'`, `what: '${b}'`);
const GI = 'tools/build-guide-images.mjs';
out.set(GI, out.get(GI).replaceAll("'docs/guide/shots'", "'edition/guide/shots'"));
patch(GI, /  await page\.selectOption\('#generator-select', 'crossHatching'[\s\S]*?await shot\('image'\);\n/, '');
patch(GI, "'flowField'", "'nettles'");

patch('tests/i18n.test.js', "'OpenPlot'", "'OpenDrawing'");
patch('tests/i18n.test.js', "test('tegninger som skriver på valgt språk", "test.skip('gjelder verktøy i UrticaOpenPlot: tegninger som skriver på valgt språk");

// 8. Strekene lagres pakket (core/<mappe>/<motiv>.bin) og pakkes ut når motivet velges. Se tools/pack-traced.mjs
for (const f of ['strokePack.js', 'strokeFiles.js']) out.set(`core/${f}`, fs.readFileSync(path.join(root, 'edition', f), 'utf8'));
for (const d of ['carvingPlates', 'rockPlates']) FOLDERS.add(d);
const TD = 'core/tracedData.js';
patch(TD, "import { seriesOn } from './series.js';", "import { seriesOn } from './series.js';\nimport { readStrokes } from './strokeFiles.js';");
patch(TD, /^const FOLDERS = \{\n[\s\S]*?^\};/m, `const FOLDERS = new Set(${JSON.stringify([...FOLDERS])});`);
patch(TD, '!Object.hasOwn(FOLDERS, folder)', '!FOLDERS.has(folder)');
patch(TD, /    const job = FOLDERS\[folder\]\(id\)\n[\s\S]*?\.then\(\(m\) => \(ready\.set\(name, m\.default\), m\.default\)\)/, '    const job = readStrokes(name)\n      .then((data) => (ready.set(name, data), data))');
patch(TD, /^\/\/ Hvert motiv er en egen fil på[^\n]*$/m, '// Hvert motiv er en egen, pakket fil (core/strokeFiles.js).');
patch(TD, /^\/\/ {3}1\. [^\n]*$/m, '//   1. legg filene i core/<mappe>/<motiv>.js med `export default { … }`, kjør node tools/pack-traced.mjs, og legg mappen i FOLDERS under');
// Tegningene som lå rett i verktøyene, hentes på samme måte som de andre
patch('core/carvingPlates.js', /(?:^import \w+ from '\.\/carvingPlates\/\w+\.js';\n)+/m, "import { tracedSet } from './tracedData.js';\n");
patch('core/carvingPlates.js', /^export const CARVING_PLATES = \{ ([\w, ]+) \};/m, (m, ids) => `export const CARVING_PLATES = tracedSet('carvingPlates', ${JSON.stringify(ids.split(', '))});`);
patch('core/rockPlates.js', "import tegneby from './rockPlates/tegneby.js';", "import { tracedSet } from './tracedData.js';");
patch('core/rockPlates.js', '= { tegneby };', "= tracedSet('rockPlates', ['tegneby']);");
patch('generators/ferns.js', /^const TRACED = \{(.*)\};/m, (m, list) => `const TRACED = tracedSet('carvingPlates', {${list.replace(/: (\w+)/g, ": '$1'")}});`);
patch('generators/ferns.js', "import { tracedData } from '../core/tracedData.js';", "import { tracedData, tracedSet } from '../core/tracedData.js';");
for (const [f, s] of out) {
  if (!/^generators\/\w+\.js$/.test(f)) continue;
  const ids = [...s.matchAll(/^import (\w+) from '\.\.\/core\/carvingPlates\/\1\.js';\n/gm)].map((m) => m[1]);
  if (!ids.length) continue;
  let now = s.replace(/^import (\w+) from '\.\.\/core\/carvingPlates\/\1\.js';\n/gm, '');
  if (!/import \{[^}]*\btracedData\b/.test(now)) now = now.replace(/^import /m, "import { tracedData } from '../core/tracedData.js';\nimport ");
  for (const id of ids) now = now.replace(new RegExp(`(?<!['\\w])${id}(?!['\\w])`, 'g'), `tracedData('carvingPlates', '${id}')`);
  out.set(f, now);
}
for (const [f, s] of out) if (typeof s === 'string' && /^(core|generators)\/\w+\.js$/.test(f)) for (const d of FOLDERS) if (new RegExp(`from '[^']*/${d}/`).test(s)) throw new Error(`${f}: henter ${d} rett fra .js-filen`);
// Workeren gir siden det den har pakket ut, og får det igjen når den må startes på nytt
patch('core/worker.js', "import { withTraced } from './tracedData.js';", "import { withTraced } from './tracedData.js';\nimport { onStrokes, rememberStrokes } from './strokeFiles.js';\n\nonStrokes((name, data) => self.postMessage({ type: 'strokes', name, data }));");
patch('core/worker.js', "  if (msg.type !== 'run') return;", "  if (msg.type === 'strokes') for (const [name, data] of msg.known) rememberStrokes(name, data);\n  if (msg.type !== 'run') return;");
const WC = 'core/workerClient.js';
patch(WC, "import { withTraced } from './tracedData.js';", "import { withTraced } from './tracedData.js';\nimport { recentStrokes, rememberStrokes } from './strokeFiles.js';");
patch(WC, '      this.worker.onmessage = (e) => this.handleMessage(e.data);', "      this.worker.onmessage = (e) => this.handleMessage(e.data);\n      if (recentStrokes().length) this.worker.postMessage({ type: 'strokes', known: recentStrokes() });");
patch(WC, '  handleMessage(msg) {\n', `  handleMessage(msg) {
    if (msg.type === 'strokes') return rememberStrokes(msg.name, msg.data);
    // Offline-filen: de pakkede strekene ligger i siden, og workeren ber om dem (tools/build-offline.mjs)
    if (msg.type === 'wantStrokes') {
      globalThis.__PP_STROKES__(msg.name).catch(() => null).then((bytes) => this.worker?.postMessage({ type: 'gotStrokes', name: msg.name, bytes }));
      return;
    }
`);
const BO = 'tools/build-offline.mjs';
patch(BO, "import { withCsp } from './csp.mjs';", "import { withCsp } from './csp.mjs';\nimport { strokeBlocks, STROKES_IN_PAGE, STROKES_IN_WORKER } from './offline-strokes.mjs';");
patch(BO, "const worker = await bundle({ entryPoints: [path.join(root, 'core/worker.js')] });", "const worker = `(() => {\\n${STROKES_IN_WORKER}\\n})();\\n` + (await bundle({ entryPoints: [path.join(root, 'core/worker.js')] }));");
patch(BO, `"if (typeof document === 'undefined') require('./core/worker.js');\\nelse require('./sketch.js');"`, "`if (typeof document === 'undefined') {\\n${STROKES_IN_WORKER}\\nrequire('./core/worker.js');\\n} else require('./sketch.js');`");
patch(BO, '`<script>\\n// Web Workeren lagt inn som tekst, så den virker fra file://\\n${extras}', '`${strokeBlocks()}\\n<script>\\n// Web Workeren lagt inn som tekst, så den virker fra file://\\n${STROKES_IN_PAGE}\\n${extras}');
patch(BO, "`${packedBlock('pp-app', both)}\\n<script>\\n${extras}", "`${strokeBlocks()}\\n${packedBlock('pp-app', both)}\\n<script>\\n${STROKES_IN_PAGE}\\n${extras}");
patch('tools/build-sw.mjs', /const tracedDirs = \[.*\];/, `const tracedDirs = ${JSON.stringify([...FOLDERS].map((f) => `core/${f}`))};`);
patch('tests/tracedAll.js', "import { GENERATORS }", "import './strokeFiles.js';\nimport fs from 'node:fs';\nimport { GENERATORS }");
out.set('tests/tracedAll.js', out.get('tests/tracedAll.js') + "for (const d of ['carvingPlates', 'rockPlates']) for (const f of fs.readdirSync(new URL(`../core/${d}`, import.meta.url))) await loadTraced(d, f.slice(0, -4));\n");
// Omrisset av disse to fulgte flekker i papiret, ikke fisken. Alt er tatt bort under, så valget av omriss vises ikke
patch('generators/oldPlates.js', "m.startsWith('ray') || m === 'limosa'", "m.startsWith('ray') || ['limosa', 'anarhichas', 'cyclopterus'].includes(m)");
// Smårester i bakgrunnen tas bort før strekene pakkes (tools/clean-traces.mjs).
// En fil som er pakket før og har det samme innholdet, pakkes ikke på nytt
const packed = readList(), strokes = {};
for (const [name, info] of Object.entries(packed)) if (ownFile(`core/${name}.bin`)) strokes[name] = info;
for (const d of FOLDERS) all(`core/${d}`);
// Strekene som ikke finnes i UrticaOpenPlot, eies her
for (const f of before) {
  const name = /^core\/(\w+\/\w+)\.bin$/.exec(f)?.[1];
  if (!name || !FOLDERS.has(name.split('/')[0]) || ownFile(f) || out.has(`core/${name}.js`)) continue;
  if (!packed[name]) throw new Error(`${f} mangler i edition/strokes.json`);
  out.set(f, fs.readFileSync(path.join(root, f)));
  strokes[name] = packed[name];
}
let cleaned = 0;
for (const [f, raw] of [...out]) {
  const name = /^core\/(\w+\/\w+)\.js$/.exec(f)?.[1];
  if (!name || !FOLDERS.has(name.split('/')[0])) continue;
  out.delete(f);
  const clean = CLEANED.includes(name.split('/')[0]) ? cleanPlate(name, raw, (await readData(raw)).data) : { text: raw, lines: 0 };
  const s = clean.text;
  cleaned += clean.lines;
  const text = crypto.createHash('sha256').update(s).digest('hex').slice(0, 16), bin = path.join(root, 'core', name + '.bin');
  if (packed[name]?.text === text && fs.existsSync(bin) && codeOf(unpackStrokes(fs.readFileSync(bin))) === packed[name].code) {
    out.set(`core/${name}.bin`, fs.readFileSync(bin));
    strokes[name] = packed[name];
  } else {
    const { bytes, head, code } = await packFile(name, s);
    out.set(`core/${name}.bin`, Buffer.from(bytes));
    strokes[name] = { head, code, text };
  }
}
console.log(`${cleaned} smårester tatt bort fra bakgrunnen`);

// 9. Skriv: ta bort det som ble kopiert sist, og legg inn det nye. Egne filer på sin vanlige plass røres ikke
for (const f of [...out.keys()]) if (ownFile(f)) out.delete(f);
const list = engine;
for (const f of before) if (!out.has(f) && !ownFile(f)) fs.rmSync(path.join(root, f), { force: true });
for (const [f, s] of out) {
  fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
  fs.writeFileSync(path.join(root, f), s);
  if (/\.(sh|command)$/.test(f)) fs.chmodSync(path.join(root, f), 0o755);
}
writeList(strokes);
fs.writeFileSync(list, JSON.stringify({ from: `https://github.com/UrticaDesign/${SISTER}`, commit: git('rev-parse', 'HEAD'), date: git('log', '-1', '--format=%cI'), tools: kept, files: [...out.keys()].sort() }, null, 1) + '\n');
for (const t of ['csp.mjs', 'build-sw.mjs']) execFileSync('node', [path.join(root, 'tools', t)], { stdio: 'inherit' });
console.log(`${out.size} filer fra ${SISTER} ${git('rev-parse', '--short', 'HEAD')}: ${tools.length} tegneverktøy og ${HELPERS.length} hjelpere`);
