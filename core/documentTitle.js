// core/documentTitle.js
// Titler på dokumenter som lastes ned (Urtica 31. des.): «dokumenter som nedlastes overalt i dette prosjektet må få
// titlen på seg». Tittelen skal stå i filnavnet, i dokumentets egen tittel (fanen og fil-listen) og på første side.
// DOM-fritt, så det kan brukes både i appen, i byggeverktøyene og i tester.

/**
 * Veiledningen på hvert språk: UrticaOpenDrawing-<tittelen i docs/guide/<språk>.md>.pdf i assets/guide.
 * tests/documentTitle.test.js kontrollerer at navnet følger tittelen.
 */
export const GUIDE_FILES = {
  nb: 'UrticaOpenDrawing-Brukerveiledning.pdf',
  da: 'UrticaOpenDrawing-Brugervejledning.pdf',
  en: 'UrticaOpenDrawing-User-guide.pdf',
  sv: 'UrticaOpenDrawing-Bruksanvisning.pdf',
  de: 'UrticaOpenDrawing-Benutzeranleitung.pdf',
};

/** Tittelen i selve dokumentet: «UrticaOpenDrawing – Brukerveiledning». */
export const documentTitle = (title) => `UrticaOpenDrawing – ${title}`;

/** Filnavn på en fil ved siden av tegningen: UrticaOpenDrawing-<hva det er>-<navn>.<ext>. Navnet beholdes lesbart. */
export function documentFile(what, name, ext) {
  const safe = (s) => String(s ?? '').normalize('NFC').replace(/[^\p{L}\p{N}\-]+/gu, '-').replace(/-{2,}/g, '-').replace(/^-|-$/g, '');
  return `${['UrticaOpenDrawing', safe(what), safe(name).slice(0, 60).replace(/-$/, '')].filter(Boolean).join('-')}.${ext}`;
}

/**
 * Tittelen på en tegning: «Fugl i skog – Fugler: Hubro – seed 12».
 * modules: [{ name, variant }] på valgt språk, ett per lag. Like deler nevnes én gang.
 */
export function drawingTitle({ designName = '', modules = [], seed = '' }) {
  const parts = [...new Set(modules.map(({ name, variant }) => (variant && variant !== name ? `${name}: ${variant}` : name)))];
  return [String(designName).trim(), parts.join(' + '), seed === '' ? '' : `seed ${seed}`].filter(Boolean).join(' – ');
}
