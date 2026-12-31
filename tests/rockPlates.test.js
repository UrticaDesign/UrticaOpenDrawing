// Fra UrticaOpenPlot (183c8f15), der tegningene lå før. De delene som gjelder utregnede valg, er ikke med.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import './tracedAll.js'; // strekene i de sporede tegningene
import { ROCK_PLATES, plateRegions } from '../core/rockPlates.js';
import * as rockArt from '../generators/rockArt.js';
import { GENERATORS } from '../generators/index.js';
import { compactPreset, expandPreset } from '../core/shareCode.js';
import { defaultParams } from '../generators/index.js';
import { runPipeline } from '../core/pipeline.js';
import { defaultGlobals } from '../core/settings.js';

// Lange linjer er standard i main: strekene telles hver for seg her
const single = { ...defaultGlobals(), penLiftMode: 'ends' };
const b = { x: 20, y: 20, w: 170, h: 257 };

test('sporet felt: alle flatene er med, lukket og innenfor tegneflaten', () => {
  const regions = plateRegions(ROCK_PLATES.tegneby, b);
  assert.equal(regions.length, ROCK_PLATES.tegneby.figs.reduce((n, f) => n + f.length, 0));
  assert.ok(regions.length >= 50 && regions.flat().length > 150);
  for (const rings of regions)
    for (const ring of rings) {
      assert.deepEqual(ring[0], ring.at(-1));
      for (const [x, y] of ring) assert.ok(x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    }
});

test('sporet felt: figurene flyttes ikke av variant, variasjon eller størrelse', () => {
  const run = (over) => runPipeline({ generator: rockArt, params: { ...defaultParams(rockArt), figure: 'tegneby', look: 'outline', detail: '1', wearPct: 0, ...over }, globals: { ...defaultGlobals(), seed: 3 } }).layers[0].polylines;
  const a = run({});
  assert.equal(a.length, plateRegions(ROCK_PLATES.tegneby, b).flat().length);
  assert.deepEqual(run({ rockVariation: 40, naturalPct: 200, sizePct: 60, count: 3, edgeMm: 1.5 }), a);
});

test('sporet felt: hakk, maling og bare hakk gir streker', () => {
  for (const look of ['peck', 'dots', 'paint', 'line']) {
    const r = runPipeline({ generator: rockArt, params: { ...defaultParams(rockArt), figure: 'tegneby', look, detail: '2' }, globals: single });
    assert.ok(r.stats.total.polylines > 150, look);
  }
});

test('nye brukere møter det sporede feltet, og gamle lenker åpner med figurene de ble laget med', () => {
  const defaults = (id) => defaultParams(GENERATORS.find((g) => g.meta.id === id));
  assert.equal(defaults('rockArt').figure, 'tegneby');
  // En lenke fra før nevner ikke motivet, fordi «farmers» var standard da.
  assert.equal(expandPreset({ g: 'rockArt', p: {}, G: {} }, defaults, {}).params.figure, 'farmers');
  assert.equal(expandPreset({ g: 'rockArt', p: { count: 14 }, G: {} }, defaults, {}).params.figure, 'farmers');
  // En ny lenke nevner alltid motivet, også når det er standard.
  for (const figure of ['tegneby', 'farmers', 'ship']) {
    const code = compactPreset({ generatorId: 'rockArt', params: { ...defaults('rockArt'), figure }, globals: {} }, defaults, {});
    assert.equal(code.p.figure, figure);
    assert.equal(expandPreset(code, defaults, {}).params.figure, figure);
  }
});

test('kornbunten er sporet, holder seg på arket, og er standard (lenker fra før får hundekjeks)', () => {
  const seeds = GENERATORS.find((g) => g.meta.id === 'seedHeads');
  assert.equal(defaultParams(seeds).species, 'sheaf');
  assert.equal(expandPreset({ g: 'seedHeads', p: {}, G: {} }, () => defaultParams(seeds), {}).params.species, 'umbel');
  for (const over of [{}, { detail: '1' }, { heightPct: 50 }, { dew: 'tips' }]) {
    const r = runPipeline({ generator: seeds, params: { ...defaultParams(seeds), species: 'sheaf', ...over }, globals: single });
    assert.ok(r.stats.total.polylines > 150, JSON.stringify(over));
    const box = r.paper.boundsMm;
    for (const l of r.layers) for (const pl of l.polylines) for (const [x, y] of pl) assert.ok(x >= box.x - 0.01 && x <= box.x + box.w + 0.01 && y >= box.y - 0.01 && y <= box.y + box.h + 0.01);
  }
});

test('vingeribbene hos Dione er sporet: speilbilde for hele dyret, og bare streker som finnes i tegningen', () => {
  const gen = GENERATORS.find((g) => g.meta.id === 'wings');
  const run = (extra) => runPipeline({ generator: gen, params: { ...defaultParams(gen), species: 'dione', ...extra }, globals: single });
  const n = (r) => r.layers.reduce((m, l) => m + l.polylines.length, 0);
  const whole = n(run({})), side = n(run({ part: 'side' }));
  assert.ok(side > 20, `én side har ${side} streker`);
  assert.ok(whole > side * 1.6 && whole <= side * 2, `hele dyret har ${whole} streker, én side ${side}`); // streker som møtes i midten, kan bli slått sammen
  assert.equal(n(run({ part: 'side', wingVariation: 50, fantasy: 80 })), side, 'ingenting regnes ut');
});
