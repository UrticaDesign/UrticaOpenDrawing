// edition/own/lindmanPlants.mjs
// Ni planter til i «Vanlige planter», omtolket fra de malte plansjene i C. A. M. Lindmans «Billeder af Nordens Flora», bind 1 (1901).
// Plansjene har trykte svarte linjer under fargen. De er fulgt med tools/painted_*.py i UrticaOpenPlot (innstillinger per plansje i
// tools/painted_plates.json der). Artslisten og navnene i velgeren står i edition/own/core/wildPlants.js og
// edition/own/generators/wildPlants.js, som er kopier av filene i UrticaOpenPlot med disse ni lagt til.
const BOOK = 'https://archive.org/details/billederafnorden01lind';
// [id, tavle, blad i skannet, dagens latinske navn, navn i boken når det er et annet, navn: nb, da, en, sv, de]
const PLANTS = [
  ['achilleaLindman', 14, 41, 'Achillea millefolium', '', 'Ryllik', 'Almindelig røllike', 'Yarrow', 'Röllika', 'Gewöhnliche Schafgarbe'],
  ['knautiaLindman', 51, 113, 'Knautia arvensis', '', 'Rødknapp', 'Blåhat', 'Field scabious', 'Åkervädd', 'Wiesen-Witwenblume'],
  ['campanulaRotundifoliaLindman', 53, 117, 'Campanula rotundifolia', '', 'Blåklokke', 'Liden klokke', 'Harebell', 'Liten blåklocka', 'Rundblättrige Glockenblume'],
  ['myosotisLindman', 81, 175, 'Myosotis scorpioides', 'Myosotis palustris', 'Engforglemmegei', 'Eng-forglemmigej', 'Water forget-me-not', 'Äkta förgätmigej', 'Sumpf-Vergissmeinnicht'],
  ['trientalisLindman', 134, 281, 'Lysimachia europaea', 'Trientalis europaea', 'Skogstjerne', 'Skovstjerne', 'Arctic starflower', 'Skogsstjärna', 'Siebenstern'],
  ['oxycoccusLindman', 144, 301, 'Vaccinium oxycoccos', 'Oxycoccus palustris', 'Stortranebær', 'Tranebær', 'Cranberry', 'Tranbär', 'Gewöhnliche Moosbeere'],
  ['ficariaLindman', 162, 337, 'Ficaria verna', 'Ranunculus ficaria', 'Vårkål', 'Vorterod', 'Lesser celandine', 'Svalört', 'Scharbockskraut'],
  ['empetrumLindman', 241, 497, 'Empetrum nigrum', '', 'Krekling', 'Revling', 'Crowberry', 'Kråkbär', 'Gewöhnliche Krähenbeere'],
  ['anthriscusLindman', 263, 541, 'Anthriscus sylvestris', 'Anthriscus silvestris', 'Hundekjeks', 'Vild kørvel', 'Cow parsley', 'Hundkäx', 'Wiesen-Kerbel'],
];
const low = (s) => s[0].toLowerCase() + s.slice(1);
/** Navnet i velgeren, som for de andre plantene etter Lindman. */
const label = ([, , , , , nb, da, en, sv, de]) => [
  `${nb}: omtolket fra malt plansje hos Lindman, 1901`, `${da}: genfortolket fra malet tavle hos Lindman, 1901`, `${en}: reinterpreted from a painted plate in Lindman, 1901`,
  `${sv}: omtolkad från målad plansch hos Lindman, 1901`, `${de}: neu interpretiert nach einer gemalten Tafel bei Lindman, 1901`,
];
/** Kilden til hver tegning, med lenke til plansjen i skannet. */
const credit = ([, plate, leaf, latin, book, nb, da, en, sv, de]) => [[
  `C. A. M. Lindman: «Billeder af Nordens Flora», bind 1 (1901), tavle ${plate}, omtolket fra malt plansje: ${low(nb)} (${latin}).${book ? ` I boken heter planten ${book}.` : ''}`,
  `C. A. M. Lindman: «Billeder af Nordens Flora», bind 1 (1901), tavle ${plate}, genfortolket fra malet tavle: ${low(da)} (${latin}).${book ? ` I bogen hedder planten ${book}.` : ''}`,
  `C. A. M. Lindman: “Billeder af Nordens Flora”, volume 1 (1901), plate ${plate}, reinterpreted from a painted plate: ${low(en)} (${latin}).${book ? ` The book calls the plant ${book}.` : ''}`,
  `C. A. M. Lindman: «Billeder af Nordens Flora», band 1 (1901), tavla ${plate}, omtolkad från målad plansch: ${low(sv)} (${latin}).${book ? ` I boken heter växten ${book}.` : ''}`,
  `C. A. M. Lindman: „Billeder af Nordens Flora“, Band 1 (1901), Tafel ${plate}, neu interpretiert nach einer gemalten Tafel: ${de} (${latin}).${book ? ` Im Buch heißt die Pflanze ${book}.` : ''}`,
], `${BOOK}/page/n${leaf - 1}/mode/1up`];

export default {
  files: PLANTS.map(([id]) => `core/plantPlates/${id}.bin`),
  descriptions: { wildPlants: '59 vanlige planter som løvetann, tyttebær og blåveis, sporet fra tresnitt, kobberstikk og malte plansjer.' },
  latin: { wildPlants: Object.fromEntries(PLANTS.map((p) => [p[0], p[3]])) },
  credits: { wildPlants: PLANTS.map(credit) },
  variantGroups: {
    wildPlants: [
      ['Eng og plen', ['achilleaLindman', 'knautiaLindman', 'campanulaRotundifoliaLindman']],
      ['Veikant og åker', ['anthriscusLindman']],
      ['Skog, hei og kratt', ['trientalisLindman', 'ficariaLindman', 'empetrumLindman']],
      ['Myr og vannkant', ['myosotisLindman', 'oxycoccusLindman']],
    ],
  },
  diceMore: {
    wildPlants: [
      { species: { of: ['achilleaLindman', 'knautiaLindman', 'campanulaRotundifoliaLindman', 'anthriscusLindman', 'myosotisLindman'] }, detail: '3' },
      { species: { of: ['trientalisLindman', 'ficariaLindman', 'empetrumLindman', 'oxycoccusLindman'] }, detail: '3' },
    ],
  },
  texts: PLANTS.map(label),
};
