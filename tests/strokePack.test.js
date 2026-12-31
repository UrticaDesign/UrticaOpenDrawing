// Strekene ligger pakket (core/strokePack.js) og skal komme helt like ut igjen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import './strokeFiles.js';
import { packStrokes, unpackStrokes } from '../core/strokePack.js';
import { loadTraced, tracedData } from '../core/tracedData.js';
import { readStrokes, recentStrokes, rememberStrokes } from '../core/strokeFiles.js';
import { PACKED, codeOf, readList } from '../tools/pack-traced.mjs';

const root = new URL('../', import.meta.url);
const back = (v) => assert.deepStrictEqual(unpackStrokes(packStrokes(v)), v);

test('alle slags innhold kommer likt ut igjen', () => {
  let a = 1;
  const rnd = (n) => (a = (a * 48271) % 2147483647) % n;
  for (const v of [null, true, false, 0, -0, 3.25, -1e-9, 2 ** 40, '', 'Blåbær «æøå» 🌿', [], {}, [[]], [1], [1, 2, 3], [0.5, 'a', null], { a: { b: [[1, 2], [3, 4], [5, 6], [7, 8]] }, 'to ord': [-0, 1] }]) back(v);
  back({ w: 5000, lines: Array.from({ length: 300 }, () => { let x = rnd(5000), y = rnd(5000); return Array.from({ length: 2 + rnd(60) }, (_, i) => (i % 2 ? (y += rnd(9) - 4) : (x += rnd(9) - 4))); }), far: Array.from({ length: 500 }, () => rnd(2 ** 30) - 2 ** 29), groups: Array.from({ length: 500 }, (_, i) => i >> 4) });
});

test('hvert motiv er det som ble pakket, og ingen ligger upakket', () => {
  const list = readList();
  let n = 0;
  for (const d of PACKED) for (const f of fs.readdirSync(new URL(`core/${d}/`, root))) {
    assert.match(f, /\.bin$/, `${d}/${f} er ikke pakket. Kjør: node tools/pack-traced.mjs`);
    const name = `${d}/${f.slice(0, -4)}`;
    assert.equal(codeOf(unpackStrokes(fs.readFileSync(new URL(`core/${name}.bin`, root)))), list[name]?.code, name);
    n++;
  }
  assert.equal(n, Object.keys(list).length);
});

test('en avkuttet fil gir en feil', () => {
  const b = fs.readFileSync(new URL('core/insects/anatis.bin', root));
  assert.throws(() => unpackStrokes(b.subarray(0, b.length >> 1)));
});

test('strekene hentes først når motivet velges, og de siste huskes', async () => {
  assert.throws(() => tracedData('insects', 'anatis'), { name: 'MissingTraced' });
  await loadTraced('insects', 'anatis');
  assert.ok(tracedData('insects', 'anatis').lines.length);
  await assert.rejects(loadTraced('insects', '../anatis'));
  assert.equal(await readStrokes('insects/anatis'), tracedData('insects', 'anatis'));
  for (let i = 0; i < 9; i++) rememberStrokes(`x/${i}`, {});
  assert.equal(recentStrokes().length, 6);
});
