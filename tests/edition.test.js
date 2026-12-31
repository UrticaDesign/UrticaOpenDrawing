// Det som er eget for UrticaOpenDrawing: utvalget, navnet, lageret i nettleseren og lenkene.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { TOOLS as FROM_PLOT, HELPERS, TEXTS } from '../edition/config.mjs';
import { withOwnTools, ownTexts } from '../edition/own.mjs';
import { GENERATORS, getGenerator, defaultParams } from '../generators/index.js';
import { copyFromPlot } from '../generators/firstVisit.js';
import { THEMES, GROUPS } from '../generators/catalog.js';
import { DICE_RECIPES } from '../core/diceRecipes.js';
import { variantLists } from '../core/variants.js';
import { VARIANT_THUMBS } from '../core/variantThumbs.js';
import { t } from '../core/i18n.js';

const TOOLS = withOwnTools(FROM_PLOT);
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
const files = JSON.parse(read('edition/engine.json')).files;

test('bare sporede tegninger og de nyttige hjelperne er med', () => {
  for (const g of GENERATORS) {
    const rule = TOOLS[g.meta.id];
    assert.ok(rule || HELPERS.includes(g.meta.id), g.meta.id);
    if (rule?.key) {
      const d = g.meta.params.find((p) => p.key === rule.key);
      assert.ok(d.options.length && d.options.every((o) => rule.keep.test(o)) && d.options.includes(d.default), g.meta.id);
    }
    for (const k of rule?.fixed ?? []) assert.equal(g.meta.params.find((p) => p.key === k).options.length, 1, `${g.meta.id}.${k}`);
    for (const [k, v] of Object.entries(defaultParams(g))) {
      const d = g.meta.params.find((p) => p.key === k);
      if (d.type === 'select') assert.ok(d.options.map(String).includes(String(v)), `${g.meta.id}.${k}`);
    }
  }
});

test('hvert verktøy står i én gruppe, og hver gruppe i ett område', () => {
  const ids = GROUPS.flatMap(([, x]) => x);
  assert.deepEqual([...ids].sort(), GENERATORS.map((g) => g.meta.id).sort());
  assert.deepEqual(THEMES.flatMap(([, x]) => x).sort(), GROUPS.map(([n]) => n).sort());
});

test('utgangspunkt og terning bruker bare valg som er med', () => {
  for (const g of GENERATORS) {
    const opts = Object.fromEntries(g.meta.params.filter((d) => d.options).map((d) => [d.key, d.options.map(String)]));
    const check = (set, where) => {
      for (const [k, v] of Object.entries(set)) if (opts[k]) for (const x of v?.of ?? [v]) assert.ok(opts[k].includes(String(x)), `${where}: ${k}=${x}`);
    };
    for (const s of g.meta.starts ?? []) check(s.params, `${g.meta.id} «${s.name}»`);
    for (const s of DICE_RECIPES[g.meta.id]?.sets ?? []) check({ ...s, ...s.when }, `terningen, ${g.meta.id}`);
  }
});

test('hvert motiv har et bilde i velgeren', () => {
  for (const g of GENERATORS) {
    assert.ok(fs.existsSync(new URL(`docs/guide/thumbs/${g.meta.id}.jpg`, root)), g.meta.id);
    for (const v of variantLists(g.meta).flatMap((l) => l.items)) assert.ok(VARIANT_THUMBS[g.meta.id]?.items.includes(v.id), `${g.meta.id} ${v.id}`);
  }
});

test('navnet er riktig, og de to programmene lagrer hver for seg', () => {
  for (const f of files.filter((x) => /\.(js|html|webmanifest)$/.test(x) && !/^(vendor|tests)\//.test(x))) {
    const s = read(f);
    if (f !== 'generators/firstVisit.js') {
      assert.doesNotMatch(s, /['"`](?:penplotter-generator|urtica-openplot)[:-]/, f);
      assert.doesNotMatch(s, /(?:getItem|setItem)\('penplotter/, f);
    }
    const plot = s.match(/UrticaOpenPlot/g)?.length ?? 0;
    if (!['index.html', 'core/algoPicker.js', 'generators/firstVisit.js', 'generators/edition.js'].includes(f)) assert.equal(plot, 0, f);
  }
  assert.match(read('sw.js'), /startsWith\('urtica-opendrawing-'\)/);
});

test('språk og penner hentes fra UrticaOpenPlot én gang, uten å endre noe der', () => {
  const m = new Map([['penplotter-lang', 'da'], ['penplotter-generator:pensets:v1', '{"a":1}'], ['penplotter-generator:v1', 'x']]);
  const before = new Map(m);
  const store = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  assert.equal(copyFromPlot(store), 2);
  assert.equal(m.get('urtica-opendrawing-lang'), 'da');
  for (const [k, v] of before) assert.equal(m.get(k), v);
  m.set('penplotter-lang', 'en');
  assert.equal(copyFromPlot(store), 0);
  assert.equal(m.get('urtica-opendrawing-lang'), 'da');
});

test('lenken til UrticaOpenPlot og de egne tekstene er på fem språk', () => {
  assert.match(read('index.html'), /class="muted sister-link">[^<]+<a href="https:\/\/urticadesign\.github\.io\/UrticaOpenPlot\/"/);
  for (const [nb, da, en, sv, de] of [...TEXTS, ...ownTexts()]) for (const [l, x] of Object.entries({ da, en, sv, de })) assert.equal(t(nb, l), x);
});

test('sw.js er laget på nytt etter siste endring', () => {
  execFileSync('node', [new URL('tools/build-sw.mjs', root).pathname, '--check']);
});

test('et ukjent verktøy fra UrticaOpenPlot gir ikke en annen tegning i lenker', () => {
  assert.notEqual(getGenerator('flowField').meta.id, 'flowField');
});

test('arter vises med navnet på språket først og dagens latinske navn i parentes, på alle språk', async () => {
  const { t } = await import('../core/i18n.js');
  const { variantLists } = await import('../core/variants.js');
  const { startLatin } = await import('../core/latinNames.js');
  const { GENERATORS: all } = await import('../generators/index.js');
  const LATIN = String.raw`[A-Z][a-z]+(?: [a-z-]+)*`;
  const noSpecies = new Set(['poster', 'penTest', 'rockArt', 'woodCarving', 'seedHeads']);
  let n = 0;
  for (const { meta } of all) {
    if (noSpecies.has(meta.id)) continue;
    for (const { items } of variantLists(meta)) for (const v of items) {
      if (v.start || /mixed$/i.test(v.value)) continue;
      n++;
      for (const lang of ['nb', 'da', 'en', 'sv', 'de']) {
        const name = t(v.name, lang);
        const m = new RegExp(`^([^(:]+) \\((${LATIN})[),]`).exec(name);
        assert.ok(m && m[1] !== m[2], `${meta.id} ${lang}: ${name}`);
      }
    }
  }
  assert.ok(n > 230);
  const birds = all.find((g) => g.meta.id === 'birds').meta;
  assert.equal(t(startLatin(birds, birds.starts.find((s) => s.name === 'Hubro')), 'sv'), 'Berguv (Bubo bubo)');
});
