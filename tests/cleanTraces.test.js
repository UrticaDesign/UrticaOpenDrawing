// Rensingen av bakgrunnen i de sporede tegningene (tools/clean-traces.mjs)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { findStrays, trimOutline, cleanData, FOLDERS, pack, unpack, KEEP, DROP, DROP_STROKES, OUTLINE } from '../tools/clean-traces.mjs';
import { unpackLines } from '../core/tracedPlate.js';
import { unpackStrokes } from '../core/strokePack.js';

const root = new URL('../core/', import.meta.url);
const box = [300, 300, 600, 300, 600, 600, 300, 600, 300, 300];
const strays = (lines, o) => findStrays(lines, 1, o).filter((p) => p.stray).flatMap((p) => p.ids).sort((a, b) => a - b);

test('flekker langt ute tas bort, det som hører til motivet, blir stående', () => {
  const lines = [
    box,
    [100, 100, 103, 101], // flekk
    [450, 450, 452, 450], // prikk inni motivet
    [450, 291, 450, 286], // værhår like utenfor
    [450, 276, 450, 272], // støvbærer i rekke ut fra motivet
    [0, 800, 0, 840], // rammen
  ];
  assert.deepEqual(strays(lines), [1, 5]);
  assert.deepEqual(strays(lines, { keep: [[101.5, 100.5]] }), [5]);
  assert.deepEqual(strays(lines, { strokes: [[449, 270, 451, 277]] }), [1, 4, 5]);
});

test('omrisset kortes bare innenfor ruten', () => {
  const ink = [[300, 300, 600, 300]], line = [300, 302, 450, 302, 450, 200, 600, 200];
  assert.deepEqual(trimOutline([line], ink, 1, [0, 0, 10, 10]), [line]);
  const [left, ...more] = trimOutline([[300, 302, 440, 302, 450, 302, 450, 200, 600, 200]], ink, 1, [0, 0, 1000, 1000]);
  assert.deepEqual(left, [300, 302, 440, 302, 450, 302]);
  assert.equal(more.length, 0);
  assert.deepEqual(trimOutline([line], ink, 1, 'all'), []);
});

test('pakkingen er den samme som programmet leser', () => {
  const lines = [[1, 2, 300, -4, 5000, 6], [7, 8]];
  assert.deepEqual(unpackLines(pack(lines)), lines);
  assert.deepEqual(unpack(pack(lines)), lines);
});

const read = (id) => unpackStrokes(fs.readFileSync(new URL(`${id}.bin`, root)));

test('ingen av tegningene har smårester igjen', () => {
  for (const d of FOLDERS) for (const f of fs.readdirSync(new URL(`${d}/`, root))) {
    const id = `${d}/${f.slice(0, -4)}`, r = cleanData(id, read(id));
    assert.ok(!r.lines && !r.outline, `${id}: ${r.lines} streker. Kjør node tools/clean-traces.mjs ${id} --write`);
  }
});

test('når en flekk tas bort, er de andre strekene like og numrene stemmer', () => {
  for (const id of ['birds/wren', 'plates/rayWhiff', 'plantPlates/bellisFuchs', 'plates/esox']) {
    const raw = read(id), text = typeof raw.lines === 'string', lines = text ? unpack(raw.lines) : raw.lines, k = Math.max(raw.w, raw.h) / 1000;
    // En ny flekk legges først i filen, langt utenfor motivet, så alle numrene må flyttes
    const spot = [-15 * k, -15 * k, -13 * k, -14 * k].map(Math.round);
    const shift = (l) => l.map((n) => n + 1);
    const dirty = { ...raw, lines: text ? pack([spot, ...lines]) : [spot, ...lines] };
    if (typeof raw.groups === 'string') {
      const g = unpack(raw.groups), all = [g[0][0], ...g.flat().slice(0, lines.length)];
      if (all.length % 2) all.push(0);
      const n = g.length === 1 ? all.length : g[0].length;
      dirty.groups = pack(Array.from({ length: Math.ceil(all.length / n) }, (_, i) => all.slice(i * n, i * n + n)));
    } else if (raw.groups) dirty.groups = [raw.groups[0], ...raw.groups];
    if (raw.rank) dirty.rank = [0, ...raw.rank];
    if (typeof raw.ends === 'string') dirty.ends = pack(unpack(raw.ends).map(shift));
    for (const key of ['joins', 'near']) if (Array.isArray(raw[key])) dirty[key] = raw[key].map((j) => [...j.slice(0, 4), j[4] + 1, j[5] + 1, ...j.slice(6)]);
    const r = cleanData(id, dirty);
    assert.equal(r.lines, 1, id);
    assert.deepEqual(r.data, raw, id);
  }
});

test('unntakene viser til filer som finnes', () => {
  for (const id of [KEEP, DROP, DROP_STROKES, OUTLINE].flatMap(Object.keys)) assert.ok(fs.existsSync(new URL(`${id}.bin`, root)), id);
});
