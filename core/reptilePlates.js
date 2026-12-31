// core/reptilePlates.js
// Frosker, salamandere, øgler, slanger og skilpadder sporet strek for strek fra gamle tresnitt som er fri for opphavsrett
// (tools/reptiles/). DOM-fri. Samme form som pattedyrene (core/mammalPlates.js): dyret og omgivelsene hver for seg.

import { region } from './birdPlates.js';
import { tracedData } from './tracedData.js';

export const REPTILE_KINDS = [
  'frog', 'toad', 'natterjack', 'edible', 'treefrog',
  'newt', 'smoothnewt', 'palmate', 'firesalamander',
  'sand', 'viviparous', 'slowworm',
  'adder', 'grass', 'smoothsnake',
  'pondturtle', 'tortoise', 'hawksbill', 'leather',
];

const ready = new Map();
/** Dyret og omgivelsene det er tegnet i: { w, h, penPx, outline, animal, ground }. */
export function reptilePlate(kind) {
  const id = REPTILE_KINDS.includes(kind) ? kind : 'frog';
  if (!ready.has(id)) {
    const raw = tracedData('reptiles', id);
    ready.set(id, { w: raw.w, h: raw.h, penPx: raw.penPx, outline: raw.outline, animal: region(raw, raw.w, raw.h), ground: region(raw.ground, raw.w, raw.h) });
  }
  return ready.get(id);
}
