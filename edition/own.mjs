// edition/own.mjs
// Tegninger som hører til her og ikke i UrticaOpenPlot. Hvert tema har sin egen fil, edition/own/<tema>.mjs, så to som jobber
// samtidig ikke endrer de samme linjene. tools/sync-engine.mjs fletter dem inn når motoren hentes. Et tema kan ha:
//   tools         { id: { after: 'mammals' } }            nye verktøy, og hvor de står i listen
//   files         ['generators/x.js', 'core/x', …]        filer og mapper som eies her. De ligger på sin vanlige plass, kopieres
//                                                         ikke fra UrticaOpenPlot og vinner over en fil med samme navn der
//   traced        ['x']                                   mapper med strekene, core/<mappe>/<motiv>.bin
//   groups        [{ name, theme, after, tools: [id] }]   grupper i velgeren
//   names, descriptions   { id: tekst }
//   credits       { id: [[tekst, lenke], …] }             legges bakerst i kildene til verktøyet
//   latin         { id: { valg: 'Rana temporaria' } }
//   variants      { id: 'species' }                       bare for nye verktøy
//   variantGroups { id: [[navn, [valg, …]], …] }          valgene legges i gruppen med samme navn, ellers blir det en ny gruppe
//   fields, dice  { id: … }                               som i core/basicFields.js og core/diceRecipes.js
//   diceMore      { id: [oppskrift, …] }                  flere oppskrifter til «Tilfeldig design» i et verktøy som finnes fra før
//   texts         [tekst, …]                              andre tekster i verktøyet
// En tekst er [norsk, dansk, engelsk, svensk, tysk], eller bare den norske når den alt finnes i i18n/keys.js.
// names, descriptions, credits, latin og variantGroups virker også for verktøy som finnes fra før.
// Skal en kopiert fil bare endres her: legg den i edition/own/ på samme sti (edition/own/core/plantPlates.js). Den vinner.
import fs from 'node:fs';

const dir = new URL('./own/', import.meta.url);
/** Filene i edition/own/ som skal vinne over dem fra UrticaOpenPlot, som stier fra roten. */
export const OVERLAY = fs.readdirSync(dir, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.includes('/') && fs.statSync(new URL(f, dir)).isFile()).sort();
export const OWN = await Promise.all(fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort().map(async (f) => (await import(new URL(f, dir).href)).default));

const each = (key) => OWN.flatMap((o) => Object.entries(o[key] ?? {}));
export const ownFile = (f) => OWN.some((o) => (o.files ?? []).some((x) => f === x || f.startsWith(x + '/')));
export const ownFolders = OWN.flatMap((o) => o.traced ?? []);

/** Listen over verktøy med de egne på plass. */
export function withOwnTools(tools) {
  const list = Object.entries(tools);
  for (const [id, { after, ...rule }] of each('tools')) {
    const at = list.findIndex(([x]) => x === after);
    list.splice(at < 0 ? list.length : at + 1, 0, [id, rule]);
  }
  return Object.fromEntries(list);
}
/** Gruppene og områdene i velgeren med de egne på plass. */
export function withOwnGroups(groups, themes) {
  const g = groups.map(([n, ids]) => [n, [...ids]]), t = themes.map(([n, names]) => [n, [...names]]);
  const put = (list, value, after, same) => {
    const at = list.findIndex((x) => same(x) === after);
    list.splice(at < 0 ? list.length : at + 1, 0, value);
  };
  for (const { name, theme, after, tools } of OWN.flatMap((o) => o.groups ?? [])) {
    const nb = nbOf(name), old = g.find(([n]) => n === nb);
    if (old) old[1].push(...tools);
    else {
      const area = t.find(([n]) => n === theme);
      if (!area) throw new Error(`edition/own: fant ikke området «${theme}»`);
      put(g, [nb, [...tools]], after, (x) => x[0]);
      put(area[1], nb, after, (x) => x);
    }
  }
  return [g, t];
}

const nbOf = (text) => (Array.isArray(text) ? text[0] : text);
const js = (v) => JSON.stringify(v);

/** Koden som legges bakerst i de kopierte filene: { fil: tekst }. */
export function ownCode() {
  const add = { 'generators/catalog.js': '', 'generators/credits.js': '', 'core/latinNames.js': '', 'core/variants.js': '', 'core/basicFields.js': '', 'core/diceRecipes.js': '' };
  const set = (file, name, key, value = (v) => v) => { for (const [id, v] of each(key)) add[file] += `${name}.${id} = ${js(value(v))};\n`; };
  set('generators/catalog.js', 'NAMES', 'names', nbOf);
  set('generators/catalog.js', 'DESCRIPTIONS', 'descriptions', nbOf);
  set('core/variants.js', 'VARIANTS', 'variants');
  set('core/basicFields.js', 'BASIC_FIELDS', 'fields');
  set('core/diceRecipes.js', 'DICE_RECIPES', 'dice');
  for (const [id, sets] of each('diceMore')) add['core/diceRecipes.js'] += `DICE_RECIPES.${id}.sets.push(...${js(sets)});\n`;
  for (const [id, list] of each('credits')) add['generators/credits.js'] += `(ALGO_CREDITS.${id} ??= []).push(\n${list.map(([text, url]) => `  ${js([nbOf(text), url])},\n`).join('')});\n`;
  for (const [id, names] of each('latin')) add['core/latinNames.js'] += `LATIN_NAMES.${id} = { ...LATIN_NAMES.${id}, ...${js(names)} };\nfor (const name of ${js(Object.values(names))}) KNOWN.add(name);\n`;
  for (const [id, list] of each('variantGroups')) for (const [name, values] of list) add['core/variants.js'] += `addGroup('${id}', ${js(nbOf(name))}, ${js(values)});\n`;
  if (add['core/variants.js'].includes('addGroup(')) add['core/variants.js'] = `function addGroup(id, name, values) {\n  const list = (VARIANT_GROUPS[id] ??= []), old = list.find(([n]) => n === name);\n  if (old) old[1].push(...values);\n  else list.push([name, values]);\n}\n${add['core/variants.js']}`;
  for (const f of Object.keys(add)) add[f] = add[f] && `\n// Lagt til fra edition/own/\n${add[f]}`;
  return add;
}

/** Alle tekstene på fem språk. */
export const ownTexts = () => {
  const out = [];
  for (const o of OWN) {
    out.push(...(o.groups ?? []).map((g) => g.name), ...Object.values(o.names ?? {}), ...Object.values(o.descriptions ?? {}), ...(o.texts ?? []));
    out.push(...Object.values(o.credits ?? {}).flat().map(([text]) => text), ...Object.values(o.variantGroups ?? {}).flat().map(([name]) => name));
  }
  return out.filter(Array.isArray);
};
