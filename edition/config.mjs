// edition/config.mjs
// Alt som skiller UrticaOpenDrawing fra UrticaOpenPlot. Motoren (penner, papir, nedlasting, språk …) er felles og kopieres
// fra UrticaOpenPlot med tools/sync-engine.mjs. Rett aldri i de kopierte filene her: rett i UrticaOpenPlot, eller i denne mappen.

export const NAME = 'UrticaOpenDrawing';
export const SISTER = 'UrticaOpenPlot';

/**
 * Verktøyene med tegninger etter gamle bilder. Den første vises når programmet åpnes første gang.
 *   keep: valgene som er sporet. Resten av valgene regnes ut og hører hjemme i UrticaOpenPlot. Uten keep er alle med.
 *   fixed: innstillinger som er låst til standardverdien (for eksempel «Leses fra et foto»)
 */
export const TOOLS = {
  birds: {},
  mammals: {},
  insects: { optional: true }, // kommer med PR 134 i UrticaOpenPlot
  nettles: {},
  wildPlants: {},
  leafVeins: { key: 'species', keep: /^traced/, fixed: ['source'] },
  ferns: { key: 'species', keep: /^traced/, fixed: ['source'] },
  seedHeads: { key: 'species', keep: /^sheaf$/, fixed: ['source'] },
  seaLife: {},
  oldPlates: {},
  shells: { key: 'species', keep: /^traced/, fixed: ['source'] },
  jellyfish: {},
  skeletons: { fixed: ['source'] },
  wings: { key: 'species', keep: /^dione$/ },
  spiderWeb: { key: 'species', keep: /^dome$/, fixed: ['source'] },
  rockArt: { key: 'figure', keep: /^tegneby$/, fixed: ['source'] },
  woodCarving: { key: 'carving', keep: /^(meyer|salin)/, fixed: ['source'] },
};

/** Nyttige hjelpere fra UrticaOpenPlot som ikke er tegninger. */
export const HELPERS = ['poster', 'penTest'];

/** Sporede verktøy i UrticaOpenPlot som med vilje ikke er med her. */
export const NOT_HERE = { statues: 'sporet fra fotografier av skulpturer, ikke fra gamle bilder' };

export const GROUPS = [
  ['Brennesler', ['nettles']],
  ['Ville planter', ['wildPlants']],
  ['Blader og bregner', ['leafVeins', 'ferns']],
  ['Kornbunt', ['seedHeads']],
  ['Fugler', ['birds']],
  ['Pattedyr', ['mammals']],
  ['Insekter og edderkopper', ['insects', 'wings', 'spiderWeb']],
  ['Dyr i havet', ['seaLife', 'oldPlates', 'shells', 'jellyfish']],
  ['Skjeletter', ['skeletons']],
  ['Kulturmønstre', ['rockArt', 'woodCarving']],
  ['Plakat og pennetest', ['poster', 'penTest']],
];
export const THEMES = [
  ['Planter', ['Brennesler', 'Ville planter', 'Blader og bregner', 'Kornbunt']],
  ['Dyr', ['Fugler', 'Pattedyr', 'Insekter og edderkopper', 'Dyr i havet', 'Skjeletter']],
  ['Kultur og håndverk', ['Kulturmønstre']],
  ['Plakat og pennetest', ['Plakat og pennetest']],
];
export const THEME_INFO = {
  Planter: 'Nesler, ville planter, blader og bregner',
  Dyr: 'Fugler, pattedyr, havdyr, insekter og skjeletter',
  'Kultur og håndverk': 'Helleristninger og treskjæring',
  'Plakat og pennetest': 'Sett tegningen i en plakat, eller prøv pennen',
};

/** Egne tekster: [norsk, dansk, engelsk, svensk, tysk]. De legges bakerst i språkfilene. */
export const TEXTS = [
  ['Kornbunt', 'Kornneg', 'Sheaf of grain', 'Kornkärve', 'Korngarbe'],
  ['Plakat og pennetest', 'Plakat og pennetest', 'Poster and pen test', 'Affisch och penntest', 'Plakat und Stifttest'],
  ['Nesler, ville planter, blader og bregner', 'Nælder, vilde planter, blade og bregner', 'Nettles, wild plants, leaves and ferns', 'Nässlor, vilda växter, blad och ormbunkar', 'Brennnesseln, Wildpflanzen, Blätter und Farne'],
  ['Fugler, pattedyr, havdyr, insekter og skjeletter', 'Fugle, pattedyr, havdyr, insekter og skeletter', 'Birds, mammals, sea animals, insects and skeletons', 'Fåglar, däggdjur, havsdjur, insekter och skelett', 'Vögel, Säugetiere, Meerestiere, Insekten und Skelette'],
  ['Helleristninger og treskjæring', 'Helleristninger og træskæring', 'Rock carvings and wood carving', 'Hällristningar och träsnideri', 'Felszeichnungen und Holzschnitzerei'],
  ['Sett tegningen i en plakat, eller prøv pennen', 'Sæt tegningen i en plakat, eller prøv pennen', 'Put the drawing in a poster, or test the pen', 'Sätt teckningen i en affisch, eller prova pennan', 'Setz die Zeichnung in ein Plakat oder teste den Stift'],
  ['Mønstre, kart og foto til tegning finner du i', 'Mønstre, kort og foto til tegning finder du i', 'Patterns, maps and photo to drawing are in', 'Mönster, kartor och foto till teckning finns i', 'Muster, Karten und Foto zu Zeichnung gibt es in'],
  ['Tegningene er sporet strek for strek fra gamle bøker og plansjer. Takk til alle som laget dem, og til bibliotekene som har skannet dem. Selve programmet har lisensen GPL-3.0 (© 2026 Urtica design).',
    'Tegningerne er sporet streg for streg fra gamle bøger og plancher. Tak til alle, der lavede dem, og til bibliotekerne, der har scannet dem. Selve programmet har licensen GPL-3.0 (© 2026 Urtica design).',
    'The drawings are traced line by line from old books and plates. Thanks to everyone who made them, and to the libraries that scanned them. The program itself is licensed under GPL-3.0 (© 2026 Urtica design).',
    'Teckningarna är spårade streck för streck från gamla böcker och planscher. Tack till alla som gjorde dem, och till biblioteken som har skannat dem. Själva programmet har licensen GPL-3.0 (© 2026 Urtica design).',
    'Die Zeichnungen sind Strich für Strich aus alten Büchern und Tafeln nachgezeichnet. Danke an alle, die sie gemacht haben, und an die Bibliotheken, die sie gescannt haben. Das Programm selbst steht unter der Lizenz GPL-3.0 (© 2026 Urtica design).'],
];

/** Ord som er annerledes her: [[norsk, dansk, engelsk, svensk, tysk], [det nye]]. Byttes overalt, også inne i lengre tekster. */
export const WORDS = [
  [['Om algoritmen', 'Om algoritmen', 'About the algorithm', 'Om algoritmen', 'Über den Algorithmus'], ['Om tegningen', 'Om tegningen', 'About the drawing', 'Om teckningen', 'Über die Zeichnung']],
  [['Søk etter algoritme', 'Søg efter algoritme', 'Search for an algorithm', 'Sök efter algoritm', 'Algorithmus suchen'], ['Søk etter tegning', 'Søg efter tegning', 'Search for a drawing', 'Sök efter teckning', 'Zeichnung suchen']],
  [['Behold forrige algoritme som lag når du bytter', 'Behold forrige algoritme som lag, når du skifter', 'Keep the previous algorithm as a layer when switching', 'Behåll föregående algoritm som lager när du byter', 'Vorherigen Algorithmus beim Wechseln als Ebene behalten'],
    ['Behold forrige tegning som lag når du bytter', 'Behold forrige tegning som lag, når du skifter', 'Keep the previous drawing as a layer when switching', 'Behåll föregående teckning som lager när du byter', 'Vorherige Zeichnung beim Wechseln als Ebene behalten']],
];

/** Størrelsen på offline-filen i MB, slik den står på nedlastingsknappen (tests/offline.test.js sier fra når den er feil). */
export const OFFLINE_MB = 73;
