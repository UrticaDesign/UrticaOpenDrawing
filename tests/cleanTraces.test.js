// Rensingen av bakgrunnen i de sporede tegningene (tools/clean-traces.mjs)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { findStrays, trimOutline, cleanPlate, pack, unpack, KEEP, DROP, DROP_STROKES, OUTLINE } from '../tools/clean-traces.mjs';
import { unpackLines } from '../core/tracedPlate.js';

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

test('en renset fil har de samme strekene ellers, numrene stemmer, og neste rensing endrer ikke noe', async () => {
  for (const id of ['birds/wren', 'plates/rayWhiff', 'seaPlates/luidia', 'plantPlates/bellisFuchs', 'plates/esox']) {
    const text = fs.readFileSync(new URL(`${id}.js`, root), 'utf8');
    const raw = (await import(new URL(`${id}.js`, root))).default;
    const r = cleanPlate(id, text, raw);
    const now = (await import(`data:text/javascript;base64,${Buffer.from(r.text).toString('base64')}`)).default;
    const again = cleanPlate(id, r.text, now);
    assert.equal(again.text, r.text, id);
    if (typeof raw.lines !== 'string') continue;
    const old = new Set(unpack(raw.lines).map(String)), left = unpack(now.lines);
    assert.ok(left.every((l) => old.has(String(l))), id);
    assert.ok(left.length > old.size * 0.95, id);
    const groups = typeof now.groups === 'string' ? unpack(now.groups).flat() : now.groups;
    assert.ok(groups.length >= left.length && groups.length <= left.length + 1, id);
    const ends = typeof now.ends === 'string' ? unpack(now.ends).flat() : now.joins.flatMap((j) => j.slice(4, 6));
    assert.ok(ends.every((n) => n >= 0 && n < left.length), id);
  }
});

test('unntakene viser til filer som finnes', () => {
  for (const id of [KEEP, DROP, DROP_STROKES, OUTLINE].flatMap(Object.keys)) assert.ok(fs.existsSync(new URL(`${id}.js`, root)), id);
});
