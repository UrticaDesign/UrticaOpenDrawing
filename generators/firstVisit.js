// generators/firstVisit.js (kildefilen er edition/firstVisit.js)
// Første gang UrticaOpenDrawing åpnes, hentes språk, utseende, penner og papir fra UrticaOpenPlot i den samme nettleseren.
// Bare kopier: ingenting i UrticaOpenPlot endres. Etterpå har hvert program sine egne innstillinger.
const FROM = {
  'penplotter-lang': 'urtica-opendrawing-lang',
  'penplotter-theme': 'urtica-opendrawing-theme',
  'penplotter-uilevel': 'urtica-opendrawing-uilevel',
  'penplotter-generator:pensets:v1': 'urtica-opendrawing:pensets:v1',
  'penplotter-generator:papers:v1': 'urtica-opendrawing:papers:v1',
  'penplotter-generator:brushes:v1': 'urtica-opendrawing:brushes:v1',
  'penplotter-generator:profiles:v1': 'urtica-opendrawing:profiles:v1',
};
const DONE = 'urtica-opendrawing:first-visit:v1';
export function copyFromPlot(store) {
  if (store.getItem(DONE)) return 0;
  store.setItem(DONE, '1');
  let n = 0;
  for (const [a, b] of Object.entries(FROM)) {
    const v = store.getItem(a);
    if (v === null || store.getItem(b) !== null) continue;
    store.setItem(b, v);
    n++;
  }
  return n;
}
try {
  if (typeof document !== 'undefined') copyFromPlot(localStorage);
} catch {
  /* lagring er slått av */
}
