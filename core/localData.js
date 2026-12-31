// core/localData.js
// Sletter alt UrticaOpenDrawing har lagret i nettleseren (unntatt selve programfilene). Nye nøkler må
// begynne med et av prefiksene under; tests/security.test.js sier fra hvis en nøkkel mangler det.

export const STORAGE_PREFIXES = ['urtica-opendrawing'];
export const isOwnKey = (k) => STORAGE_PREFIXES.some((p) => String(k).startsWith(p));

/** Fjerner egne nøkler fra ett lager (localStorage eller sessionStorage). Gir antallet. */
export function clearOwnKeys(storage) {
  const keys = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (k !== null && isOwnKey(k)) keys.push(k);
  }
  keys.forEach((k) => storage.removeItem(k));
  return keys.length;
}

/** Kartutsnitt og andre data hentet underveis (sw.js, RUNTIME). */
export async function clearRuntimeCache() {
  try {
    await globalThis.caches?.delete('urtica-opendrawing-data');
  } catch {
    /* ikke tilgjengelig fra file:// */
  }
}
