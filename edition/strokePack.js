// core/strokePack.js (kildefilen er edition/strokePack.js)
// Tapsfri pakking av dataene til de sporede tegningene, laget for lange streker der hvert punkt ligger nær det forrige.
// Hvert tall lagres som avstanden fra det forrige, og aritmetisk koding gir de vanligste avstandene kortest kode. Filene blir
// omtrent en tredel så store. Regner bare med hele tall, så resultatet er det samme i alle nettlesere.
//   unpackStrokes(bytes) → dataene   (core/tracedData.js, når et motiv velges)
//   packStrokes(data) → bytes        (tools/pack-traced.mjs)
// Pakking og utpakking går gjennom den samme koden (walk): kodeverket c enten skriver biten det får, eller leser den.

const TOP = 2 ** 24;

class Writer {
  low = 0; range = 0xffffffff; cache = 0; pending = 1; out = [];
  shift() {
    if (this.low < 0xff000000 || this.low >= 2 ** 32) {
      const carry = this.low >= 2 ** 32 ? 1 : 0;
      for (let b = this.cache; this.pending; this.pending--, b = 0xff) this.out.push((b + carry) & 255);
      this.cache = Math.floor(this.low / TOP) & 255;
    }
    this.pending++;
    this.low = (this.low % TOP) * 256;
  }
  /** p: sannsynligheten for 1, av 65536 */
  bit(p, b) {
    const part = (this.range >>> 16) * p;
    if (b) this.range = part;
    else { this.low += part; this.range -= part; }
    while (this.range < TOP) { this.range = (this.range * 256) >>> 0; this.shift(); }
    return b;
  }
  done() {
    for (let i = 0; i < 5; i++) this.shift();
    return Uint8Array.from(this.out);
  }
}

class Reader {
  constructor(src) {
    this.src = src;
    this.at = 1;
    this.range = 0xffffffff;
    this.code = 0;
    for (let i = 0; i < 4; i++) this.code = ((this.code << 8) | this.next()) >>> 0;
  }
  next() {
    if (this.at > this.src.length + 8) throw new Error('Skadet');
    return this.src[this.at++] | 0;
  }
  bit(p) {
    const part = (this.range >>> 16) * p;
    let b = 1;
    if (this.code < part) this.range = part;
    else { b = 0; this.code -= part; this.range -= part; }
    while (this.range < TOP) { this.range = (this.range * 256) >>> 0; this.code = ((this.code << 8) | this.next()) >>> 0; }
    return b;
  }
}

/** Sannsynligheter som lærer underveis: snittet av en rask og en treg. */
class Odds {
  constructor(n) { this.fast = new Uint16Array(n).fill(32768); this.slow = new Uint16Array(n).fill(32768); this.seen = new Uint8Array(n); }
  code(c, i, b) {
    const f = this.fast[i], s = this.slow[i], n = this.seen[i];
    b = c.bit(Math.min(65000, Math.max(536, (f + s) >>> 1)), b);
    const rf = n < 4 ? n + 1 : 5, rs = n < 7 ? n + 1 : 7;
    if (n < 7) this.seen[i] = n + 1;
    this.fast[i] = b ? f + ((65535 - f) >> rf) : f - (f >> rf);
    this.slow[i] = b ? s + ((65535 - s) >> rs) : s - (s >> rs);
    return b;
  }
}

const size = (v) => 32 - Math.clz32(Math.abs(v)); // antall biter i tallet
const cap = (v, m) => (v < m ? v : m);
const sign = (v) => (v < 0 ? 0 : v ? 2 : 1);

/** Ett tall: hvor mange biter det har, fortegnet og så bitene. near og way er det som er kjent fra tallene rett før. */
class Numbers {
  constructor(near, way = 1) { this.size = new Odds(near * 32); this.sign = new Odds(way); this.top = new Odds(33 * 8 * 8); }
  code(c, v, near = 0, way = 0) {
    const want = size(v);
    let n = 0;
    while (this.size.code(c, near * 32 + n, n < want ? 1 : 0)) if (++n > 31) throw new Error('Skadet');
    if (!n) return 0;
    const minus = this.sign.code(c, way, v < 0 ? 1 : 0), full = Math.abs(v);
    let got = 1;
    for (let j = n - 2; j >= 0; j--) {
      const b = (full >>> j) & 1;
      got = got * 2 + (n - 2 - j < 3 ? this.top.code(c, (n * 8 + cap(near & 7, 7)) * 8 + (got & 7), b) : c.bit(32768, b));
    }
    return minus ? -got : got;
  }
}

// Strekene i noen av datafilene er pakket som tekst fra før (unpackLines i core/tracedPlate.js). De pakkes om til tall og tilbake.
const SIGNS = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i)).filter((c) => !'\'"\\`$<'.includes(c)).slice(0, 88);
const SIGN_AT = new Map(SIGNS.map((c, i) => [c, i]));
function textToSteps(text) {
  const out = [];
  for (const word of text.split(' ')) {
    const flat = [];
    let v = 0, unit = 1;
    for (const ch of word) {
      const n = SIGN_AT.get(ch);
      if (n === undefined) return null;
      v += (n % 44) * unit;
      unit *= 44;
      if (n >= 44) continue;
      flat.push(v % 2 ? -(v + 1) / 2 : v / 2);
      v = 0;
      unit = 1;
    }
    out.push(flat);
  }
  return out;
}
function stepsToText(lines) {
  return lines.map((l) => {
    let s = '';
    for (const step of l) {
      let v = step < 0 ? -2 * step - 1 : 2 * step;
      while (v >= 44) { s += SIGNS[44 + (v % 44)]; v = Math.floor(v / 44); }
      s += SIGNS[v];
    }
    return s;
  }).join(' ');
}

// Havdyrene har sin egen tekstform (unpack i core/seaPlates.js): to tegn for hvert tall, og «!» foran et langt hopp
const SEA = Array.from({ length: 92 }, (_, i) => String.fromCharCode(35 + i)).filter((c) => c !== '\\');
const SEA_AT = new Map(SEA.map((c, i) => [c, i]));
function seaToPoints(text) {
  const out = [];
  for (const word of text.split(' ')) {
    let i = 0;
    const one = () => SEA_AT.get(word[i++]) ?? NaN, two = () => one() * 91 + one();
    const l = [two(), two()];
    while (i < word.length) {
      if (word[i] === '!') { i++; l.push(two(), two()); } else l.push(l[l.length - 2] + one() - 45, l[l.length - 1] + one() - 45);
    }
    if (l.some(Number.isNaN)) return null;
    out.push(l);
  }
  return out;
}
function pointsToSea(lines) {
  const two = (v) => SEA[Math.floor(v / 91)] + SEA[v % 91];
  return lines.map((l) => {
    let s = two(l[0]) + two(l[1]);
    for (let i = 2; i < l.length; i += 2) {
      const dx = l[i] - l[i - 2], dy = l[i + 1] - l[i - 1];
      s += Math.abs(dx) > 45 || Math.abs(dy) > 45 ? '!' + two(l[i]) + two(l[i + 1]) : SEA[dx + 45] + SEA[dy + 45];
    }
    return s;
  }).join(' ');
}

const KINDS = { null: 0, false: 1, true: 2, int: 3, text: 4, number: 5, list: 6, object: 7, line: 8, steps: 9, rows: 10, sea: 11 };
const isInt = (v) => Number.isInteger(v) && Math.abs(v) < 2 ** 30 && !Object.is(v, -0);

function kindOf(v) {
  if (v === null) return KINDS.null;
  if (v === false) return KINDS.false;
  if (v === true) return KINDS.true;
  if (typeof v === 'number') return isInt(v) ? KINDS.int : KINDS.number;
  if (typeof v === 'string') {
    const steps = v.length > 40 && textToSteps(v);
    if (steps && steps.every((l) => l.every(isInt)) && stepsToText(steps) === v) return KINDS.steps;
    const sea = v.length > 40 && seaToPoints(v);
    return sea && pointsToSea(sea) === v ? KINDS.sea : KINDS.text;
  }
  if (Array.isArray(v)) {
    if (v.length && v.every(isInt)) return KINDS.line;
    const n = v[0]?.length;
    return v.length > 3 && n > 0 && n <= 8 && v.every((r) => Array.isArray(r) && r.length === n && r.every(isInt)) ? KINDS.rows : KINDS.list;
  }
  if (typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) return KINDS.object;
  throw new TypeError(`Kan ikke pakke ${typeof v}`);
}

/** Skriver v med c, eller leser den når c er en Reader (da er v udefinert). */
function walk(c, v, writing) {
  const kinds = new Odds(16 * 16), counts = new Numbers(12), ints = new Numbers(1), letters = new Odds(256 * 256), sets = new Map();
  const about = (key) => {
    if (!sets.has(key)) sets.set(key, { x: new Numbers(343, 81), y: new Numbers(343, 81), start: new Numbers(8, 1), turn: new Numbers(8, 1), col: Array.from({ length: 8 }, () => new Numbers(8, 3)), mode: new Odds(16), at: [0, 0] });
    return sets.get(key);
  };
  const text = (s) => {
    const src = writing ? new TextEncoder().encode(s) : null;
    const n = counts.code(c, src?.length, 1), out = writing ? src : new Uint8Array(n);
    for (let i = 0, prev = 0; i < n; i++) {
      let node = 1;
      for (let j = 7; j >= 0; j--) node = node * 2 + letters.code(c, prev * 256 + node, writing ? (src[i] >> j) & 1 : 0);
      prev = out[i] = node & 255;
    }
    return writing ? s : new TextDecoder().decode(out);
  };
  /** steps: listen holder avstandene selv. Ellers er den punktene x, y, x, y … */
  const line = (l, m, steps) => {
    const n = counts.code(c, l?.length, 2), out = new Array(n);
    let px = steps ? 0 : m.at[0], py = steps ? 0 : m.at[1], a = 0, b = 0, a2 = 0, b2 = 0;
    for (let i = 0; i < n; i += 2) {
      const two = i + 1 < n;
      let dx = writing ? l[i] - px : 0, dy = writing && two ? l[i + 1] - py : 0;
      if (!i) {
        dx = m.start.code(c, dx);
        if (two) dy = m.turn.code(c, dy, cap(size(dx), 7));
      } else {
        dx = m.x.code(c, dx, cap(size(a), 6) * 49 + cap(size(b), 6) * 7 + cap(size(a2), 6), sign(a) * 27 + sign(b) * 9 + sign(a2) * 3 + sign(b2));
        if (two) dy = m.y.code(c, dy, cap(size(dx), 6) * 49 + cap(size(b), 6) * 7 + cap(size(a), 6), sign(dx) * 27 + sign(b) * 9 + sign(a) * 3 + sign(b2));
        a2 = a; b2 = b; a = dx; b = dy;
      }
      out[i] = px + dx;
      if (two) out[i + 1] = py + dy;
      if (!steps) { px = out[i]; if (two) py = out[i + 1]; }
    }
    if (!steps) m.at = [px, py];
    return out;
  };
  /** Korte rader med like mange tall, for eksempel forbindelser: hver kolonne for seg. */
  const rows = (v, m) => {
    const n = counts.code(c, v?.length, 3), w = counts.code(c, v?.[0].length, 4), out = [];
    // Kolonnen følger enten raden over eller tallet to plasser foran: det som gir minst tall
    const by = Array.from({ length: w }, (_, j) => {
      let best = 0;
      if (writing && j > 1) { let up = 0, left = 0; v.forEach((r, i) => { up += size(r[j] - (v[i - 1]?.[j] ?? 0)); left += size(r[j] - r[j - 2]); }); best = left < up ? 1 : 0; }
      return m.mode.code(c, j, best);
    });
    let old = new Array(w).fill(0), last = new Array(w).fill(0);
    for (let i = 0; i < n; i++) {
      const row = [], d = [];
      for (let j = 0; j < w; j++) {
        const from = by[j] ? row[j - 2] : old[j];
        d[j] = m.col[j].code(c, writing ? v[i][j] - from : 0, cap(size(last[j]), 7), sign(last[j]));
        row[j] = from + d[j];
      }
      out.push(row);
      old = row;
      last = d;
    }
    return out;
  };
  /** Én lang rad der tallene følger det forrige, for eksempel gruppen til hver strek. */
  const chain = (l, m) => {
    const n = counts.code(c, l?.length, 5), out = new Array(n);
    for (let i = 0, prev = 0, d = 0; i < n; i++) {
      d = m.col[0].code(c, writing ? l[i] - prev : 0, cap(size(d), 7), sign(d));
      prev = out[i] = prev + d;
    }
    return out;
  };
  const value = (v, key, above) => {
    let kind = 0;
    const want = writing ? kindOf(v) : 0;
    for (let j = 3, node = 1; j >= 0; j--) { const b = kinds.code(c, above * 16 + node, (want >> j) & 1); node = node * 2 + b; kind = node & 15; }
    if (kind === KINDS.null) return null;
    if (kind === KINDS.false) return false;
    if (kind === KINDS.true) return true;
    if (kind === KINDS.int) return ints.code(c, v);
    if (kind === KINDS.number) return Number(text(writing ? String(Object.is(v, -0) ? '-0' : v) : ''));
    if (kind === KINDS.text) return text(v);
    if (kind === KINDS.steps) {
      const m = about(key), src = writing ? textToSteps(v) : null, n = counts.code(c, src?.length, 0), out = [];
      for (let i = 0; i < n; i++) out.push(line(src?.[i], m, true));
      return writing ? v : stepsToText(out);
    }
    if (kind === KINDS.sea) {
      const m = about(key), src = writing ? seaToPoints(v) : null, n = counts.code(c, src?.length, 0), out = [];
      for (let i = 0; i < n; i++) out.push(line(src?.[i], m, false));
      return writing ? v : pointsToSea(out);
    }
    if (kind === KINDS.line) {
      const m = about(key);
      // Punkter eller en rad med enkelttall?
      let single = 0;
      if (writing && above !== KINDS.list) { let one = 0, two = 0; for (let i = 0; i < v.length; i++) { one += size(v[i] - (v[i - 1] ?? 0)); two += size(v[i] - (v[i - 2] ?? 0)); } single = one < two ? 1 : 0; }
      return above !== KINDS.list && m.mode.code(c, 9, single) ? chain(v, m) : line(v, m, false);
    }
    if (kind === KINDS.rows) return rows(v, about(key));
    if (kind === KINDS.list) {
      const n = counts.code(c, v?.length, 6), out = [];
      for (let i = 0; i < n; i++) out.push(value(v?.[i], key, kind));
      return out;
    }
    if (kind !== KINDS.object) throw new Error('Skadet');
    const names = writing ? Object.keys(v) : [], n = counts.code(c, names.length, 7), out = {};
    for (let i = 0; i < n; i++) { const k = text(names[i]); out[k] = value(v?.[k], k, kind); }
    return out;
  };
  return value(v, '', 0);
}

export function packStrokes(data) {
  const c = new Writer();
  walk(c, data, true);
  return c.done();
}

export const unpackStrokes = (bytes) => walk(new Reader(bytes), undefined, false);
