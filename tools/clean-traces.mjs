// tools/clean-traces.mjs
// Renser bakgrunnen i de sporede tegningene (Urtica 31. des.: «Det er fortsatt smårester av linjer i bakgrunnen»).
//   node tools/clean-traces.mjs                      viser hva som ville blitt tatt bort, uten å endre noe
//   node tools/clean-traces.mjs --write              endrer de pakkede filene i core/
//   node tools/clean-traces.mjs birds/wren --write   bare ett motiv
// Skriptet kan kjøres om igjen: en renset fil endres ikke. tools/sync-engine.mjs renser det som hentes fra UrticaOpenPlot.
//
// Tre slag rester tas bort:
//   1. Flekker i papiret: små biter som ligger langt fra alt annet og har åpent papir ut mot kanten.
//   2. Rester av rammen rundt bildet: rette streker langs kanten av utsnittet.
//   3. Omriss som følger en flekk i papiret i stedet for motivet. De er funnet for hånd og står i OUTLINE.
// Det som ligger inntil motivet (værhår, løse spisser), i rekke ut fra det (støvbærere) eller inni det (prikker),
// blir stående. Unntakene som er sett på for hånd, står i KEEP og DROP.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { packStrokes, unpackStrokes } from '../edition/strokePack.js';

// Alle mål er i tusendeler av motivets lengste side
const SIDE = 1000, PAD = 20, N = SIDE + 2 * PAD;
const LINK = 4; // streker nærmere enn dette hører sammen i én bit
const HOP = 12; // en bit som ligger nærmere motivet enn dette, hører til motivet
const LARGE = 25; // så store biter er alltid motiv
const OPEN = 0.2; // så stor del av retningene ut fra en rest må ende på åpent papir
const FAR = 6; // omriss lenger fra strekene enn dette følger ikke motivet (bare i rutene i OUTLINE)

/** Biter som hører til motivet selv om regelen peker på dem: { motiv: [[x, y], …] }, midt i biten. */
export const KEEP = {
  'reptiles/edible': [[4, 396]], // strek ytterst ved en tå
  'plantPlates/lotusLindman': [[72, 870]], // frøet i naturlig størrelse
  'seaPlates/cladophora': [[321, 51], [166, 133], [57, 155], [53, 145]], // ytterste spisser på algen
  'seaPlates/corallina': [[261, 88]],
  'seaPlates/griffithsia': [[383, 55]],
  'seaPlates/thyone': [[103, 17], [100, 19]], // spissen av en fangarm
  'carvingPlates/mccook154': [[10, 921], [11, 856], [821, 627]], // tråder i edderkoppnettet
  'carvingPlates/newman17': [[594, 936], [608, 942]], // røtter
};
/** Biter som skal bort selv om regelen lar dem stå: { motiv: [[x0, y0, x1, y1], …] }. Biter som ligger helt innenfor ruten. */
export const DROP = {
  'plantPlates/geraniumSylvaticumFD': [[950, 920, 995, 970]], // kanten av arket
  'plantPlates/callaFD': [[250, 480, 280, 505]], // gul flekk i papiret (sett i skannet)
  'plantPlates/bellisFuchs': [[915, 130, 965, 170]], // tre brune flekker i papiret (sett i skannet)
  'plates/rayKitt': [[135, 300, 190, 335], [660, 0, 700, 25]], // nabofisken og tittelen på plansjen
  'plates/rayPoorCod': [[860, 585, 960, 609]], // kanten av arket
  'plates/rayWhiff': [[300, 420, 480, 545], [800, 595, 840, 625], [950, 575, 990, 610]], // nabofisken, målestrek og figurtallet
};
/** Som DROP, men for enkeltstreker som ligger så nær motivet at de regnes som en del av det. */
export const DROP_STROKES = {
  'plates/rayKitt': [[570, 0, 700, 24], [670, 0, 715, 34]], // tittelen på plansjen
  'plates/rayForkbeard': [[915, 266, 982, 276]], // målestrek
  'plates/rayRockling': [[830, 0, 900, 22]], // finnen på nabofisken
  'insects/aporia': [[383, 456, 403, 465]], // himmelen bak følehornet
};
/** Omriss som følger flekker i papiret: ruten [x0, y0, x1, y1] der det skal bort når det ligger langt fra strekene, eller 'all'. */
export const OUTLINE = {
  'plates/anarhichas': 'all', // hele omrisset er kanten av utsnittet, ikke fisken
  'plates/cyclopterus': 'all',
  'plates/esox': [0, 0, 165, 320],
  'plates/lophius': [0, 250, 130, 600],
  'plates/clupea': [0, 280, 60, 340],
  'plates/gadus': [50, 285, 90, 330],
};

/** Mappene som renses. Bladene har bare streker innenfor omrisset, og helleristningene er figurer som skal stå hver for seg. */
export const FOLDERS = ['reptiles', 'birds', 'carvingPlates', 'insects', 'jellyfishPlates', 'mammals', 'plantPlates', 'plates', 'seaPlates', 'shellPlates', 'skeletonPlates'];

// --- Pakkingen, som i core/tracedPlate.js og core/seaPlates.js ---
const SIGNS = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i)).filter((c) => !'\'"\\`$<'.includes(c)).slice(0, 88);
const SIGN_AT = new Map(SIGNS.map((c, i) => [c, i]));
export function unpack(text) {
  const out = [];
  let x = 0, y = 0;
  for (const word of text ? text.split(' ') : []) {
    const flat = [];
    let v = 0, unit = 1, isX = true;
    for (const c of word) {
      const n = SIGN_AT.get(c);
      v += (n % 44) * unit;
      unit *= 44;
      if (n >= 44) continue;
      const step = v % 2 ? -(v + 1) / 2 : v / 2;
      if (isX) x += step;
      else { y += step; flat.push(x, y); }
      isX = !isX;
      v = 0;
      unit = 1;
    }
    out.push(flat);
  }
  return out;
}
export function pack(lines) {
  let x = 0, y = 0;
  const num = (d) => {
    let v = d < 0 ? -2 * d - 1 : 2 * d, s = '';
    while (v >= 44) { s += SIGNS[44 + (v % 44)]; v = Math.floor(v / 44); }
    return s + SIGNS[v];
  };
  return lines.map((l) => {
    let s = '';
    for (let i = 0; i < l.length; i += 2) { s += num(l[i] - x) + num(l[i + 1] - y); x = l[i]; y = l[i + 1]; }
    return s;
  }).join(' ');
}
const CODES = Array.from({ length: 92 }, (_, i) => 35 + i).filter((c) => c !== 92);
const CODE_AT = new Map(CODES.map((c, i) => [c, i]));
export function unpackSea(s) {
  return s.split(' ').map((w) => {
    let i = 0;
    const one = () => CODE_AT.get(w.charCodeAt(i++)), two = () => one() * 91 + one();
    let x = two(), y = two();
    const l = [x, y];
    while (i < w.length) {
      if (w[i] === '!') { i++; x = two(); y = two(); } else { x += one() - 45; y += one() - 45; }
      l.push(x, y);
    }
    return l;
  });
}

// --- Finne restene ---
const extent = (cells) => cells.reduce((b, q) => [Math.min(b[0], q % N), Math.min(b[1], Math.floor(q / N)), Math.max(b[2], q % N), Math.max(b[3], Math.floor(q / N))], [N, N, 0, 0]);
const size = (l) => { let s = 0; for (let i = 2; i < l.length; i += 2) s += Math.hypot(l[i] - l[i - 2], l[i + 1] - l[i - 1]); return s; };
function cellsOf(l, k) {
  const out = new Set();
  for (let i = 0; i < l.length; i += 2) {
    const j = Math.max(0, i - 2), n = Math.max(1, Math.ceil((Math.hypot(l[i] - l[j], l[i + 1] - l[j + 1]) * k) / 0.7));
    for (let t = 0; t <= n; t++) {
      const x = Math.round((l[j] + ((l[i] - l[j]) * t) / n) * k) + PAD, y = Math.round((l[j + 1] + ((l[i + 1] - l[j + 1]) * t) / n) * k) + PAD;
      if (x > 0 && y > 0 && x < N - 1 && y < N - 1) out.add(y * N + x);
    }
  }
  return [...out];
}

/** Bitene i en tegning (flate streker, k er tusendeler per bildepunkt), hver med `stray`: sant når biten er en rest. */
export function findStrays(lines, k, { keep = [], drop = [], strokes = [] } = {}) {
  const out = (l) => strokes.some((r) => l.every((v, i) => v * k >= r[i % 2] && v * k <= r[2 + (i % 2)]));
  const dropped = lines.map(out);
  const cells = lines.map((l, i) => (dropped[i] ? [] : cellsOf(l, k)));
  const root = lines.map((_, i) => i), top = (i) => { while (root[i] !== i) i = root[i] = root[root[i]]; return i; };
  const at = new Int32Array(N * N).fill(-1);
  cells.forEach((c, i) => c.forEach((q) => { if (at[q] < 0) at[q] = i; else root[top(i)] = top(at[q]); }));
  const near = [];
  for (let dy = 0; dy <= LINK; dy++) for (let dx = -LINK; dx <= LINK; dx++) if ((dy || dx > 0) && dx * dx + dy * dy <= LINK * LINK) near.push(dy * N + dx);
  for (const c of cells) for (const q of c) for (const d of near) if (at[q + d] >= 0) { const a = top(at[q]), b = top(at[q + d]); if (a !== b) root[b] = a; }
  const byRoot = new Map();
  lines.forEach((l, i) => {
    const r = top(i);
    if (!byRoot.has(r)) byRoot.set(r, { ids: [], cells: [], ink: 0 });
    const p = byRoot.get(r);
    p.ids.push(i); p.ink += size(l) * k;
    for (const q of cells[i]) p.cells.push(q);
  });
  const parts = [...byRoot.values()].filter((p) => p.cells.length);
  for (const p of parts) { p.box = extent(p.cells); p.mid = [(p.box[0] + p.box[2]) / 2 - PAD, (p.box[1] + p.box[3]) / 2 - PAD]; }
  const all = parts.reduce((b, p) => [Math.min(b[0], p.box[0]), Math.min(b[1], p.box[1]), Math.max(b[2], p.box[2]), Math.max(b[3], p.box[3])], [N, N, 0, 0]);
  const wide = (p) => Math.hypot(p.box[2] - p.box[0], p.box[3] - p.box[1]);
  // En rett strek langs kanten av utsnittet kan være en rest av rammen, så den regnes ikke som motiv bare fordi den er lang
  const edge = (p) => {
    const w = p.box[2] - p.box[0], h = p.box[3] - p.box[1];
    return (w <= 3 && w < h * 0.15 && (p.box[0] - all[0] < 8 || all[2] - p.box[2] < 8)) || (h <= 3 && h < w * 0.15 && (p.box[1] - all[1] < 8 || all[3] - p.box[3] < 8));
  };
  const inDrop = (p) => drop.some((r) => p.box[0] - PAD >= r[0] && p.box[1] - PAD >= r[1] && p.box[2] - PAD <= r[2] && p.box[3] - PAD <= r[3]);
  for (const p of parts) {
    p.drop = inDrop(p);
    p.kept = !p.drop && (keep.some((m) => Math.hypot(m[0] - p.mid[0], m[1] - p.mid[1]) < 4) || (!edge(p) && (wide(p) >= LARGE || p.ink >= 60 || (wide(p) >= 9 && p.ids.length >= 5))));
  }
  // Alt som kan nås fra motivet i små hopp, hører til motivet
  const owner = new Int32Array(N * N).fill(-1);
  parts.forEach((p, i) => p.cells.forEach((q) => { owner[q] = i; }));
  const reach = [];
  for (let dy = -HOP; dy <= HOP; dy++) for (let dx = -HOP; dx <= HOP; dx++) if (dx * dx + dy * dy <= HOP * HOP) reach.push([dx, dy]);
  const loose = parts.filter((p) => !p.kept && !p.drop);
  for (let found = true; found; ) {
    found = false;
    for (const p of loose) {
      if (p.kept) continue;
      p.kept = p.cells.some((q) => reach.some(([dx, dy]) => {
        const x = (q % N) + dx, y = Math.floor(q / N) + dy;
        return x >= 0 && y >= 0 && x < N && y < N && owner[y * N + x] >= 0 && parts[owner[y * N + x]].kept;
      }));
      if (p.kept) found = true;
    }
  }
  // Resten må ha åpent papir rundt seg. Det som ligger inni motivet, er prikker og mønster
  const ink = new Uint8Array(N * N);
  for (const p of parts) if (p.kept) for (const q of p.cells) ink[q] = ink[q + 1] = ink[q + N] = 1;
  for (const p of loose) {
    if (p.kept || edge(p)) continue;
    let open = 0;
    for (let a = 0; a < 32; a++) {
      const dx = Math.cos((a * Math.PI) / 16), dy = Math.sin((a * Math.PI) / 16);
      let x = p.mid[0] + PAD, y = p.mid[1] + PAD;
      while (x > 1 && y > 1 && x < N - 2 && y < N - 2 && !ink[Math.floor(y) * N + Math.floor(x)]) { x += dx; y += dy; }
      if (!(x > 1 && y > 1 && x < N - 2 && y < N - 2)) open++;
    }
    p.kept = open / 32 < OPEN;
  }
  for (const p of parts) p.stray = !p.kept;
  dropped.forEach((d, i) => { if (d) parts.push({ ids: [i], cells: [], stray: true, mid: [lines[i][0] * k, lines[i][1] * k] }); });
  return parts;
}

/** Tar bort omrisset innenfor ruten der det ligger langt fra strekene. Resten deles i de stykkene som følger motivet. */
export function trimOutline(outline, lines, k, area) {
  if (area === 'all') return [];
  const ink = new Uint8Array(N * N);
  for (const l of lines) for (const q of cellsOf(l, k)) ink[q] = 1;
  const wrong = (x, y) => {
    if (x * k < area[0] || y * k < area[1] || x * k > area[2] || y * k > area[3]) return false;
    const cx = Math.round(x * k) + PAD, cy = Math.round(y * k) + PAD;
    for (let dy = -FAR; dy <= FAR; dy++) for (let dx = -FAR; dx <= FAR; dx++) if (dx * dx + dy * dy <= FAR * FAR && ink[(cy + dy) * N + cx + dx]) return false;
    return true;
  };
  const out = [];
  for (const l of outline) {
    const pieces = [[]];
    for (let i = 0; i < l.length; i += 2) {
      const j = Math.max(0, i - 2), n = Math.max(1, Math.ceil((Math.hypot(l[i] - l[j], l[i + 1] - l[j + 1]) * k) / 3));
      let bad = false;
      for (let t = 1; t <= n; t++) if (wrong(l[j] + ((l[i] - l[j]) * t) / n, l[j + 1] + ((l[i + 1] - l[j + 1]) * t) / n)) bad = true;
      if (bad) pieces.push([]);
      if (!wrong(l[i], l[i + 1])) pieces[pieces.length - 1].push(l[i], l[i + 1]);
    }
    if (pieces.length === 1) { out.push(l); continue; }
    // Et lukket omriss som er delt, begynner midt i et stykke: det siste og det første er samme linje
    const last = pieces[pieces.length - 1], first = pieces[0];
    if (first.length && last.length && Math.hypot(first[0] - last[last.length - 2], first[1] - last[last.length - 1]) * k < 2) { pieces.pop(); pieces[0] = [...last, ...first]; }
    out.push(...pieces.filter((q) => size(q) * k >= 25));
  }
  return out;
}

// --- Lese og skrive datafilene ---
const PEN_LAYERS = ['main', 'edge', 'inner', 'twigs', 'shade', 'whole', 'cells', 'bones', 'ribs'];
/** Strekene i en fil, hver med hvor den kommer fra, og en funksjon som gir filen uten noen av dem. */
function open(id, raw) {
  const lists = [];
  const read = (o, key, kind) => {
    const v = o[key];
    if (v == null || v.length === 0) return null;
    const packed = typeof v === 'string';
    const lines = packed ? (kind === 'sea' ? unpackSea(v) : unpack(v)) : v;
    const list = { o, key, packed, kind, lines, words: packed ? v.split(' ') : null };
    lists.push(list);
    return list;
  };
  const regions = [];
  if (raw.s) read(raw, 's', 'sea');
  else if (raw.main !== undefined || raw.bones) PEN_LAYERS.forEach((key) => read(raw, key));
  else for (const o of raw.ground ? [raw, raw.ground] : [raw]) {
    const region = { o, lines: read(o, 'lines') };
    if (region.lines) regions.push(region);
    (o.dark || []).forEach((_, i) => read(o.dark, i));
  }
  // Omrisset i de sporede plantene er ringer rundt mørke flater: en ring rundt en flekk skal bort med flekken
  if (id.startsWith('plantPlates/')) read(raw, 'outline');
  return { lists, regions };
}

const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const once = (text, from, to) => {
  if (from === to) return text;
  const at = text.indexOf(from);
  if (at < 0 || text.indexOf(from, at + 1) >= 0) throw new Error('Fant ikke dataene nøyaktig ett sted i filen');
  return text.slice(0, at) + to + text.slice(at + from.length);
};
/** Bytter ut en liste med tall i filen. Tallene kan være skrevet på flere måter (358.0), så innholdet sammenlignes. */
function swapList(text, key, old, now) {
  const want = JSON.stringify(old);
  for (const m of text.matchAll(new RegExp(`"?\\b${key}\\b"?:\\s*(?=\\[)`, 'g'))) {
    const from = m.index + m[0].length;
    let to = from, depth = 0;
    do { if (text[to] === '[') depth++; else if (text[to] === ']') depth--; to++; } while (depth && to < text.length);
    let v;
    try { v = JSON.parse(text.slice(from, to)); } catch { continue; }
    if (JSON.stringify(v) === want) return text.slice(0, from) + JSON.stringify(now) + text.slice(to);
  }
  throw new Error(`Fant ikke ${key} i filen`);
}
const quoted = (text, s) => (text.includes(`"${s}"`) ? `"${s}"` : `'${s}'`);

/**
 * Renser én datafil. `text` er innholdet i filen og `raw` det den gir ut (export default).
 * Gir { text, strays, lines, outline }: den rensede filen, restene som ble tatt bort (med plass og størrelse), antall
 * streker borte og om omrisset ble kortet.
 */
export function cleanPlate(id, text, raw) {
  const k = SIDE / Math.max(raw.w, raw.h);
  const { lists, regions } = open(id, raw);
  const outlineText = typeof raw.outline === 'string', outline = outlineText ? null : raw.outline?.length ? raw.outline : null;
  const flat = lists.flatMap((l) => l.lines);
  // Forbindelsene over hull binder strekene sammen, så de er med når bitene finnes
  const joins = regions.flatMap(({ o }) => (typeof o.joins === 'string' ? unpack(o.joins) : (o.joins || []).map((j) => j.slice(0, 4))).filter((j) => j.length));
  const parts = findStrays([...flat, ...joins], k, { keep: KEEP[id], drop: DROP[id], strokes: DROP_STROKES[id] });
  const strays = parts.filter((p) => p.stray).map((p) => ({ ...p, ids: p.ids.filter((i) => i < flat.length) })).filter((p) => p.ids.length);
  const gone = new Set(strays.flatMap((p) => p.ids));
  let out = text, from = 0;
  const swap = (a, b) => { out = once(out, a, b); };
  const swapAll = (key, old, now) => { out = swapList(out, key, old, now); };
  for (const list of lists) {
    const stay = list.lines.map((_, i) => !gone.has(from + i));
    from += list.lines.length;
    if (!stay.includes(false)) continue;
    const old = list.o[list.key];
    if (list.kind === 'sea') swap(JSON.stringify(old), JSON.stringify(list.words.filter((_, i) => stay[i]).join(' ')));
    else if (list.packed) {
      if (pack(list.lines) !== old) throw new Error(`${id}: pakkingen av ${list.key} er ukjent`);
      const q = quoted(out, old);
      swap(q, q[0] + pack(list.lines.filter((_, i) => stay[i])) + q[0]);
    } else if (Array.isArray(list.o)) swap(JSON.stringify(old), JSON.stringify(old.filter((_, i) => stay[i])));
    else swapAll(list.key, old, old.filter((_, i) => stay[i]));
    const region = regions.find((r) => r.lines === list);
    if (!region) continue;
    // Gruppene, forbindelsene og rekkefølgen viser til strekene med nummer, så numrene må følge med
    const { o } = region, now = [];
    let n = 0;
    stay.forEach((s) => now.push(s ? n++ : -1));
    if (typeof o.groups === 'string') {
      const all = unpack(o.groups), nums = all.flat().slice(0, stay.length).filter((_, i) => stay[i]);
      if (nums.length % 2) nums.push(0);
      const lens = all.length === 1 ? null : all[0].length;
      swap(JSON.stringify(o.groups), JSON.stringify(pack(lens ? chunk(nums, lens) : [nums])));
    } else for (const key of ['groups', 'rank']) if (o[key]) swapAll(key, o[key], o[key].filter((_, i) => stay[i]));
    if (typeof o.joins === 'string') {
      const j = unpack(o.joins), ends = unpack(o.ends), num = ends.flat(), rest = [], pairs = [];
      j.forEach((l, i) => { if (stay[num[2 * i]] && stay[num[2 * i + 1]]) { rest.push(l); pairs.push(now[num[2 * i]], now[num[2 * i + 1]]); } });
      if (o.joins) {
        swap(JSON.stringify(o.joins), JSON.stringify(pack(rest)));
        swap(JSON.stringify(o.ends), JSON.stringify(pack(ends.length === 1 ? [pairs] : chunk(pairs, ends[0].length))));
      }
    } else for (const key of ['joins', 'near']) if (o[key]?.length) {
      const rest = o[key].filter((q) => stay[q[4]] && stay[q[5]]).map((q) => [...q.slice(0, 4), now[q[4]], now[q[5]], ...q.slice(6)]);
      swapAll(key, o[key], rest);
    }
  }
  let trimmed = false;
  if (OUTLINE[id] && outline) {
    const rest = trimOutline(outline, flat.filter((_, i) => !gone.has(i)), k, OUTLINE[id]);
    trimmed = rest.length !== outline.length || rest.some((l, i) => !same(l, outline[i]));
    if (trimmed) swapAll('outline', outline, rest);
  }
  return { text: out, strays, lines: gone.size, outline: trimmed };
}
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, (i + 1) * n));

/** Det samme for innholdet i en pakket fil. Gir også `data`, det rensede innholdet. */
export function cleanData(id, data) {
  const r = cleanPlate(id, JSON.stringify(data), data);
  return { ...r, data: JSON.parse(r.text) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { codeOf, readList, writeList } = await import('./pack-traced.mjs');
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const write = process.argv.includes('--write'), only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const list = readList();
  let files = 0, lines = 0;
  for (const folder of FOLDERS) for (const f of fs.existsSync(path.join(root, 'core', folder)) ? fs.readdirSync(path.join(root, 'core', folder)).filter((x) => x.endsWith('.bin')).sort() : []) {
    const id = `${folder}/${f.slice(0, -4)}`, file = path.join(root, 'core', folder, f);
    if (only.length && !only.includes(id)) continue;
    const r = cleanData(id, unpackStrokes(fs.readFileSync(file)));
    if (!r.lines && !r.outline) continue;
    files++; lines += r.lines;
    console.log(`${id}: ${r.strays.length} rester (${r.lines} streker)${r.outline ? ', omrisset kortet' : ''}${process.argv.includes('--places') ? ' ' + r.strays.map((p) => p.mid.map(Math.round).join(',')).join(' ') : ''}`);
    if (!write) continue;
    const bytes = packStrokes(r.data);
    if (!isDeepStrictEqual(unpackStrokes(bytes), r.data)) throw new Error(`${id}: utpakkingen ga ikke det samme tilbake`);
    fs.writeFileSync(file, bytes);
    list[id] = { head: list[id]?.head ?? '', code: codeOf(r.data) };
  }
  if (write) writeList(list);
  console.log(`${files} tegninger, ${lines} streker${write ? ' tatt bort' : ' ville blitt tatt bort (kjør med --write)'}`);
}
