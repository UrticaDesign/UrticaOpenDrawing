// tools/offline-strokes.mjs
// De pakkede strekene i offline-filen (tools/build-offline.mjs). Hvert motiv ligger som en egen blokk i siden, og pakkes ut
// først når det velges. Workeren ser ikke siden, så den ber om blokken den trenger (core/workerClient.js svarer).
import fs from 'node:fs';
import path from 'node:path';
import { PACKED } from './pack-traced.mjs';

const core = new URL('../core/', import.meta.url).pathname;
const names = PACKED.flatMap((d) => (fs.existsSync(path.join(core, d)) ? fs.readdirSync(path.join(core, d)).filter((f) => f.endsWith('.bin')).sort().map((f) => `${d}/${f.slice(0, -4)}`) : []));

export const strokeBlocks = () => names.map((name) => `<script type="application/x-strokes" id="strokes:${name}">${fs.readFileSync(path.join(core, name + '.bin')).toString('base64')}</script>`).join('\n');

export const STROKES_IN_PAGE = "globalThis.__PP_STROKES__ = async (name) => Uint8Array.from(atob(document.getElementById('strokes:' + name).textContent), (c) => c.charCodeAt(0));";

export const STROKES_IN_WORKER = `const waiting = new Map();
globalThis.__PP_STROKES__ = (name) => new Promise((ok, no) => {
  waiting.set(name, (bytes) => (bytes ? ok(bytes) : no(new Error(name))));
  self.postMessage({ type: 'wantStrokes', name });
});
self.addEventListener('message', (e) => { if (e.data.type === 'gotStrokes') waiting.get(e.data.name)?.(e.data.bytes); });`;
