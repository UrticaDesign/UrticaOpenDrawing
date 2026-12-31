// core/strokeFiles.js (kildefilen er edition/strokeFiles.js)
// Leser de pakkede strekene til et motiv (core/<mappe>/<motiv>.bin) og pakker dem ut når motivet velges.
// Workeren avsluttes når en ny jobb kommer før den forrige er ferdig. Siden husker derfor de siste motivene og gir dem til den
// nye workeren, så strekene ikke må pakkes ut på nytt for hver endring.
import { unpackStrokes } from './strokePack.js';

const KEEP = 6;
const recent = new Map(); // 'birds/tufted' -> dataene, de sist brukte bakerst
let tell = null;

export const recentStrokes = () => [...recent];
export function rememberStrokes(name, data) {
  recent.delete(name);
  recent.set(name, data);
  if (recent.size > KEEP) recent.delete(recent.keys().next().value);
}
/** fn(navn, data) får vite om hvert motiv som er pakket ut. */
export const onStrokes = (fn) => { tell = fn; };

async function download(name) {
  const url = new URL(`./${name}.bin`, import.meta.url).href;
  let res = await fetch(url).catch(() => null);
  if (!res?.ok) res = await fetch(`${url}?retry=${Date.now()}`);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  return new Uint8Array(await res.arrayBuffer());
}

/** Dataene til et motiv, for eksempel 'birds/tufted'. Offline-filen og testene leser filene selv, med __PP_STROKES__. */
export async function readStrokes(name) {
  let data = recent.get(name);
  if (!data) {
    data = unpackStrokes(await (globalThis.__PP_STROKES__ ?? download)(name));
    tell?.(name, data);
  }
  rememberStrokes(name, data);
  return data;
}
