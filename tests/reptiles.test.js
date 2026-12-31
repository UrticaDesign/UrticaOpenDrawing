// tests/reptiles.test.js
// «Frosker, øgler og slanger»: strekene er sporet fra originalene og skal bare skaleres til arket, aldri regnes om.
// Prøver også at tegninger som bare finnes her (edition/own/), er flettet riktig inn.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import './tracedAll.js';
import { REPTILE_KINDS, reptilePlate } from '../core/reptilePlates.js';
import { reptileImage, generate, meta } from '../generators/reptiles.js';
import { ALGO_CREDITS } from '../generators/credits.js';
import { NAMES, GROUPS } from '../generators/catalog.js';
import { VARIANT_GROUPS } from '../core/variants.js';
import { LATIN_NAMES } from '../core/latinNames.js';
import { t } from '../core/i18n.js';
import { OWN, OVERLAY, ownFile, withOwnGroups } from '../edition/own.mjs';

const root = new URL('../', import.meta.url);
const b = { x: 10, y: 10, w: 190, h: 277 };
const defaults = Object.fromEntries(meta.params.filter((p) => p.key).map((p) => [p.key, p.default]));
const run = (params = {}) => generate({ boundsMm: b, params: { ...defaults, ...params } });
const layer = (layers, name) => layers.find((l) => l.name === name)?.polylines ?? [];

test('hvert dyr har egne streker, fyller arket uten å gå utenfor og har bilde av originalen', () => {
  for (const species of REPTILE_KINDS) {
    const layers = run({ species });
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    assert.ok(layer(layers, 'Dyret').length > 1000, species);
    for (const l of layers) for (const pl of l.polylines) for (const [x, y] of pl) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    assert.ok(x0 >= b.x - 0.3 && x1 <= b.x + b.w + 0.3 && y0 >= b.y - 0.3 && y1 <= b.y + b.h + 0.3, species);
    assert.ok(Math.max((x1 - x0) / b.w, (y1 - y0) / b.h) > 0.97, `${species} fyller ikke arket`);
    assert.equal(layers[0].plate.src, reptileImage(species));
    assert.ok(fs.existsSync(new URL(reptileImage(species), root)), species);
  }
});

test('omgivelsene er av fra start, og kommer med når de slås på', () => {
  assert.equal(layer(run(), 'Omgivelser').length, 0);
  assert.ok(layer(run({ reptileGround: true }), 'Omgivelser').length > 1000);
});

test('hvert dyr har lenke til siden i boken og står i én gruppe', () => {
  const pages = ALGO_CREDITS.reptiles.filter(([, url]) => url.includes('/page/n'));
  assert.equal(new Set(pages.map(([, url]) => url)).size, REPTILE_KINDS.length);
  assert.deepEqual(VARIANT_GROUPS.reptiles.flatMap(([, v]) => v).sort(), [...REPTILE_KINDS].sort());
  assert.deepEqual(Object.keys(LATIN_NAMES.reptiles).sort(), [...REPTILE_KINDS].sort());
});

test('dataene er hele: en gruppe per strek, og forbindelsene viser til streker som finnes', () => {
  for (const species of REPTILE_KINDS) for (const part of ['animal', 'ground']) {
    const d = reptilePlate(species)[part];
    assert.equal(d.groups.length, d.lines.length, species);
    for (const j of d.joins) assert.ok(j.length === 6 && d.lines[j[4]] && d.lines[j[5]], species);
  }
});

test('det som er eget for dette programmet, er flettet inn og kopieres ikke fra UrticaOpenPlot', () => {
  const copied = new Set(JSON.parse(fs.readFileSync(new URL('edition/engine.json', root), 'utf8')).files);
  for (const o of OWN) {
    for (const f of o.files ?? []) {
      assert.ok(fs.existsSync(new URL(f, root)), f);
      assert.ok(![...copied].some((c) => c === f || c.startsWith(f + '/')), `${f} står også i edition/engine.json`);
    }
    for (const [id, name] of Object.entries(o.names ?? {})) {
      assert.equal(NAMES[id], name[0]);
      ['nb', 'da', 'en', 'sv', 'de'].forEach((lang, i) => assert.equal(t(name[0], lang), name[i]));
    }
    for (const [id, list] of Object.entries(o.credits ?? {})) for (const [text, url] of list) assert.ok(ALGO_CREDITS[id].some(([a, u]) => a === [text].flat()[0] && u === url), `${id}: ${url}`);
    for (const [id, names] of Object.entries(o.latin ?? {})) for (const [k, v] of Object.entries(names)) assert.equal(LATIN_NAMES[id][k], v);
  }
  for (const f of OVERLAY) assert.ok(fs.readFileSync(new URL(f, root)).equals(fs.readFileSync(new URL('edition/own/' + f, root))) || /\.js$/.test(f), `${f}: hent motoren på nytt`);
  assert.ok(ownFile('core/reptiles/frog.bin') && !ownFile('core/reptilesOther.js'));
  assert.deepEqual(GROUPS.map(([n]) => n).filter((n) => n.startsWith('Frosker')).length, 1);
});

test('en gruppe kan legges etter en annen eller utvides', () => {
  const [g, th] = withOwnGroups([['Pattedyr', ['mammals']], ['Skjeletter', ['skeletons']]], [['Dyr', ['Pattedyr', 'Skjeletter']]]);
  assert.deepEqual(g.map(([n]) => n), ['Pattedyr', 'Frosker, øgler, slanger og skilpadder', 'Skjeletter']);
  assert.deepEqual(th[0][1], g.map(([n]) => n));
});
