// generators/index.js
// Register over alle generatorer. Nye generatorer legges til her.

import { NAMES } from './catalog.js';
import { onlyTraced, fitRecipes } from './edition.js';
import { DICE_RECIPES } from '../core/diceRecipes.js';
import { CLOSE_GAPS_PARAM, GAP_MM, GAP_TOOLS } from '../core/closeGaps.js';
import * as poster from './poster.js';
import * as penTest from './penTest.js';
import * as birds from './birds.js';
import * as mammals from './mammals.js';
import * as reptiles from './reptiles.js';
import * as insects from './insects.js';
import * as nettles from './nettles.js';
import * as wildPlants from './wildPlants.js';
import * as seaLife from './seaLife.js';
import * as oldPlates from './oldPlates.js';
import * as jellyfish from './jellyfish.js';

import { WIDER_RANGES, widen } from '../core/ranges.js';

import * as spiderWeb from './spiderWeb.js';
import * as leafVeins from './leafVeins.js';
import * as shells from './shells.js';
import * as seedHeads from './seedHeads.js';
import * as wings from './wings.js';
import * as skeletons from './skeletons.js';
import * as rockArt from './rockArt.js';
import * as woodCarving from './woodCarving.js';
import * as ferns from './ferns.js';
const RULES = {
  leafVeins: { key: "species", keep: /^traced/, fixed: ["source"] },
  ferns: { key: "species", keep: /^traced/, fixed: ["source"] },
  seedHeads: { key: "species", keep: /^sheaf$/, fixed: ["source"] },
  shells: { key: "species", keep: /^traced/, fixed: ["source"] },
  skeletons: { key: undefined, keep: undefined, fixed: ["source"] },
  wings: { key: "species", keep: /^dione$/, fixed: undefined },
  spiderWeb: { key: "species", keep: /^dome$/, fixed: ["source"] },
  rockArt: { key: "figure", keep: /^tegneby$/, fixed: ["source"] },
  woodCarving: { key: "carving", keep: /^(meyer|salin)/, fixed: ["source"] },
};
export const GENERATORS = [birds, mammals, reptiles, insects, nettles, wildPlants, leafVeins, ferns, seedHeads, seaLife, oldPlates, shells, jellyfish, skeletons, wings, spiderWeb, rockArt, woodCarving, poster, penTest].map((g) => onlyTraced(g, RULES[g.meta.id]));
fitRecipes(DICE_RECIPES, GENERATORS, RULES);
for (const g of GENERATORS) widen(g.meta.params, WIDER_RANGES[g.meta.id]);
// Presise visningsnavn fra katalogen
for (const g of GENERATORS) if (NAMES[g.meta.id]) g.meta.name = NAMES[g.meta.id];
// Alle design kan roteres på arket fra sitt eget panel (Urtica 18. desember)
export const PLACEMENT_PARAMS = [
  { type: 'heading', label: 'Plassering på arket' },
  { key: 'designRotateDeg', basic: true, label: 'Roter designet (°)', type: 'range', min: -180, max: 180, step: 1, default: 0, noRandom: true, help: 'Roterer hele designet rundt midten av tegneområdet. Formen og arket står stille.' },
  { key: 'designRotateFit', basic: true, label: 'Krymp så alt får plass', type: 'checkbox', default: true, noRandom: true, showIf: (p) => Math.abs(p.designRotateDeg || 0) > 0.01, help: 'Av: hjørnene som havner utenfor margen, klippes bort.' },
  { key: 'designScalePct', basic: true, label: 'Størrelse (%)', type: 'range', min: 10, max: 300, step: 1, default: 100, noRandom: true, help: 'Gjør designet mindre eller større rundt midten. Det som havner utenfor margen, klippes bort. Nyttig når flere lag i lagstabelen skal plasseres hver for seg.' },
  { key: 'designRecompute', label: 'Mindre design regnes ut på nytt (samme strektetthet)', type: 'checkbox', default: true, noRandom: true, advanced: true, showIf: (p) => (p.designScalePct ?? 100) < 100, help: 'På: algoritmen tegner på nytt i det mindre området, så avstanden mellom strekene er den samme. Av: hele designet krympes, så strekene kommer tettere.' },
  { key: 'designOffsetXPct', basic: true, label: 'Flytt sidelengs (% av bredden)', type: 'range', min: -100, max: 100, step: 1, default: 0, noRandom: true },
  { key: 'designOffsetYPct', basic: true, label: 'Flytt opp/ned (% av høyden)', type: 'range', min: -100, max: 100, step: 1, default: 0, noRandom: true },
];
for (const g of GENERATORS) if (!g.meta.params.some((d) => d.key === 'designRotateDeg')) g.meta.params.push(...PLACEMENT_PARAMS);
// Færre penneløft: alle verktøy kan lukke små glipper. De som har en egen innstilling for det, får ikke en til
for (const g of GENERATORS) {
  if (g.meta.closeGaps || g.meta.params.some((d) => d.key === 'closeGapsMm')) continue;
  const at = g.meta.params.findIndex((d) => d === PLACEMENT_PARAMS[0]);
  g.meta.params.splice(at < 0 ? g.meta.params.length : at, 0, GAP_TOOLS.includes(g.meta.id) ? { ...CLOSE_GAPS_PARAM, default: GAP_MM } : CLOSE_GAPS_PARAM);
}

export function getGenerator(id) {
  return GENERATORS.find((g) => g.meta.id === id) || GENERATORS[0];
}

export function defaultParams(generator) {
  const out = {};
  for (const def of generator.meta.params) if (def.key) out[def.key] = def.default;
  return out;
}
