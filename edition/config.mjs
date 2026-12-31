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
  Dyr: 'Fugler, pattedyr, frosker, slanger, havdyr, insekter og skjeletter',
  'Kultur og håndverk': 'Helleristninger og treskjæring',
  'Plakat og pennetest': 'Sett tegningen i en plakat, eller prøv pennen',
};

/** Egne tekster: [norsk, dansk, engelsk, svensk, tysk]. De legges bakerst i språkfilene. */
export const TEXTS = [
  ['Kornbunt', 'Kornneg', 'Sheaf of grain', 'Kornkärve', 'Korngarbe'],
  ['Plakat og pennetest', 'Plakat og pennetest', 'Poster and pen test', 'Affisch och penntest', 'Plakat und Stifttest'],
  ['Nesler, ville planter, blader og bregner', 'Nælder, vilde planter, blade og bregner', 'Nettles, wild plants, leaves and ferns', 'Nässlor, vilda växter, blad och ormbunkar', 'Brennnesseln, Wildpflanzen, Blätter und Farne'],
  ['Fugler, pattedyr, frosker, slanger, havdyr, insekter og skjeletter', 'Fugle, pattedyr, frøer, slanger, havdyr, insekter og skeletter', 'Birds, mammals, frogs, snakes, sea animals, insects and skeletons', 'Fåglar, däggdjur, grodor, ormar, havsdjur, insekter och skelett', 'Vögel, Säugetiere, Frösche, Schlangen, Meerestiere, Insekten und Skelette'],
  ['Helleristninger og treskjæring', 'Helleristninger og træskæring', 'Rock carvings and wood carving', 'Hällristningar och träsnideri', 'Felszeichnungen und Holzschnitzerei'],
  ['Sett tegningen i en plakat, eller prøv pennen', 'Sæt tegningen i en plakat, eller prøv pennen', 'Put the drawing in a poster, or test the pen', 'Sätt teckningen i en affisch, eller prova pennan', 'Setz die Zeichnung in ein Plakat oder teste den Stift'],
  ['Mønstre, kart og foto til tegning finner du i', 'Mønstre, kort og foto til tegning finder du i', 'Patterns, maps and photo to drawing are in', 'Mönster, kartor och foto till teckning finns i', 'Muster, Karten und Foto zu Zeichnung gibt es in'],
  ['Tegningene er sporet strek for strek fra gamle bøker og plansjer. Takk til alle som laget dem, og til bibliotekene som har skannet dem. Selve programmet har lisensen GPL-3.0 (© 2026 Urtica design).',
    'Tegningerne er sporet streg for streg fra gamle bøger og plancher. Tak til alle, der lavede dem, og til bibliotekerne, der har scannet dem. Selve programmet har licensen GPL-3.0 (© 2026 Urtica design).',
    'The drawings are traced line by line from old books and plates. Thanks to everyone who made them, and to the libraries that scanned them. The program itself is licensed under GPL-3.0 (© 2026 Urtica design).',
    'Teckningarna är spårade streck för streck från gamla böcker och planscher. Tack till alla som gjorde dem, och till biblioteken som har skannat dem. Själva programmet har licensen GPL-3.0 (© 2026 Urtica design).',
    'Die Zeichnungen sind Strich für Strich aus alten Büchern und Tafeln nachgezeichnet. Danke an alle, die sie gemacht haben, und an die Bibliotheken, die sie gescannt haben. Das Programm selbst steht unter der Lizenz GPL-3.0 (© 2026 Urtica design).'],
];

/** Beskrivelsene i velgeren og veiledningen der UrticaOpenPlot også nevner utregnede valg eller foto: { id: [norsk, dansk, engelsk, svensk, tysk] } */
export const DESCRIPTIONS = {
  leafVeins: ['Blader fra trær, sporet strek for strek fra gamle avtrykk av ekte blader.', 'Blade fra træer, sporet streg for streg fra gamle aftryk af ægte blade.', 'Tree leaves, traced line by line from old prints of real leaves.', 'Blad från träd, spårade streck för streck från gamla avtryck av riktiga blad.', 'Blätter von Bäumen, Strich für Strich nach alten Abdrücken echter Blätter gezeichnet.'],
  ferns: ['Bregner, sporet strek for strek fra gamle bøker om planter.', 'Bregner, sporet streg for streg fra gamle bøger om planter.', 'Ferns, traced line by line from old books about plants.', 'Ormbunkar, spårade streck för streck från gamla böcker om växter.', 'Farne, Strich für Strich aus alten Pflanzenbüchern nachgezeichnet.'],
  seedHeads: ['En bunt med korn, sporet strek for strek fra en gammel mønsterbok.', 'Et bundt korn, sporet streg for streg fra en gammel mønsterbog.', 'A sheaf of grain, traced line by line from an old pattern book.', 'En kärve med säd, spårad streck för streck från en gammal mönsterbok.', 'Eine Korngarbe, Strich für Strich aus einem alten Musterbuch nachgezeichnet.'],
  shells: ['Skjell og snegler, sporet strek for strek fra kobberstikk fra 1777.', 'Muslinger og snegle, sporet streg for streg fra kobberstik fra 1777.', 'Shells and snails, traced line by line from copper engravings from 1777.', 'Musslor och snäckor, spårade streck för streck från kopparstick från 1777.', 'Muscheln und Schnecken, Strich für Strich nach Kupferstichen von 1777 gezeichnet.'],
  skeletons: ['Skjeletter av fisk, fugler, dinosaurer og andre dyr, sporet strek for strek fra gamle plansjer.', 'Skeletter af fisk, fugle, dinosaurer og andre dyr, sporet streg for streg fra gamle plancher.', 'Skeletons of fish, birds, dinosaurs and other animals, traced line by line from old plates.', 'Skelett av fiskar, fåglar, dinosaurier och andra djur, spårade streck för streck från gamla planscher.', 'Skelette von Fischen, Vögeln, Dinosauriern und anderen Tieren, Strich für Strich nach alten Tafeln gezeichnet.'],
  wings: ['Sommerfuglvinger med ribber, etter en tegning fra 1898.', 'Sommerfuglevinger med ribber, efter en tegning fra 1898.', 'Butterfly wings with veins, after a drawing from 1898.', 'Fjärilsvingar med ribbor, efter en teckning från 1898.', 'Schmetterlingsflügel mit Adern, nach einer Zeichnung von 1898.'],
  spiderWeb: ['Et edderkoppnett formet som en kuppel, sporet fra en gammel bok om edderkopper.', 'Et edderkoppespind formet som en kuppel, sporet fra en gammel bog om edderkopper.', 'A dome-shaped spider web, traced from an old book about spiders.', 'Ett spindelnät format som en kupol, spårat från en gammal bok om spindlar.', 'Ein kuppelförmiges Spinnennetz, nach einem alten Buch über Spinnen gezeichnet.'],
  rockArt: ['Helleristninger fra Tegneby i Tanum, sporet fra en gammel gjengivelse.', 'Helleristninger fra Tegneby i Tanum, sporet fra en gammel gengivelse.', 'Rock carvings from Tegneby in Tanum, traced from an old illustration.', 'Hällristningar från Tegneby i Tanum, spårade från en gammal avbildning.', 'Felszeichnungen aus Tegneby in Tanum, nach einer alten Abbildung gezeichnet.'],
  woodCarving: ['Akantus og dyr i slyng, sporet strek for strek fra gamle bøker om ornamenter.', 'Akantus og dyr i slyng, sporet streg for streg fra gamle bøger om ornamenter.', 'Acanthus and interlaced animals, traced line by line from old books about ornament.', 'Akantus och djur i slingor, spårade streck för streck från gamla böcker om ornament.', 'Akanthus und verschlungene Tiere, Strich für Strich aus alten Ornamentbüchern nachgezeichnet.'],
};

/** Ord som er annerledes her: [[norsk, dansk, engelsk, svensk, tysk], [det nye]]. Byttes overalt, også inne i lengre tekster. */
export const WORDS = [
  [['Om algoritmen', 'Om algoritmen', 'About the algorithm', 'Om algoritmen', 'Über den Algorithmus'], ['Om tegningen', 'Om tegningen', 'About the drawing', 'Om teckningen', 'Über die Zeichnung']],
  [['Søk etter algoritme', 'Søg efter algoritme', 'Search for an algorithm', 'Sök efter algoritm', 'Algorithmus suchen'], ['Søk etter tegning', 'Søg efter tegning', 'Search for a drawing', 'Sök efter teckning', 'Zeichnung suchen']],
  [['Behold forrige algoritme som lag når du bytter', 'Behold forrige algoritme som lag, når du skifter', 'Keep the previous algorithm as a layer when switching', 'Behåll föregående algoritm som lager när du byter', 'Vorherigen Algorithmus beim Wechseln als Ebene behalten'],
    ['Behold forrige tegning som lag når du bytter', 'Behold forrige tegning som lag, når du skifter', 'Keep the previous drawing as a layer when switching', 'Behåll föregående teckning som lager när du byter', 'Vorherige Zeichnung beim Wechseln als Ebene behalten']],
];

/**
 * Artsnavn der navnet på språket skal stå først og dagens latinske navn i parentes (Urtica 31. des.): [norsk tekst i UrticaOpenPlot, [norsk, dansk, engelsk, svensk, tysk]].
 * null: uendret. Har arten ikke noe navn i bruk på språket, brukes navnet på gruppen den hører til.
 */
export const RELABEL = [
  ['Dyr', [null, null, 'Animals', null, 'Tiere']], // området i velgeren står i flertall
  ['Archaeopteryx siemensii (urfugl)', ['Urfugl (Archaeopteryx siemensii)', 'Urfugl (Archaeopteryx siemensii)', 'Archaeopteryx (Archaeopteryx siemensii): early bird', 'Urfågel (Archaeopteryx siemensii)', 'Urvogel (Archaeopteryx siemensii)']],
  ['Triceratops prorsus (dinosaur)', ['Triceratops (Triceratops prorsus): dinosaur', 'Triceratops (Triceratops prorsus): dinosaur', 'Triceratops (Triceratops prorsus): dinosaur', 'Triceratops (Triceratops prorsus): dinosaurie', 'Triceratops (Triceratops prorsus): Dinosaurier']],
  ['Stegosaurus ungulatus (dinosaur)', ['Stegosaurus (Stegosaurus ungulatus): dinosaur', 'Stegosaurus (Stegosaurus ungulatus): dinosaur', 'Stegosaurus (Stegosaurus ungulatus): dinosaur', 'Stegosaurus (Stegosaurus ungulatus): dinosaurie', 'Stegosaurus (Stegosaurus ungulatus): Dinosaurier']],
  ['Tyrannosaurus rex (dinosaur)', ['Tyrannosaurus (Tyrannosaurus rex): dinosaur', 'Tyrannosaurus (Tyrannosaurus rex): dinosaur', 'Tyrannosaurus (Tyrannosaurus rex): dinosaur', 'Tyrannosaurus (Tyrannosaurus rex): dinosaurie', 'Tyrannosaurus (Tyrannosaurus rex): Dinosaurier']],
  ['Brontosaurus excelsus (dinosaur)', ['Brontosaurus (Brontosaurus excelsus): dinosaur', 'Brontosaurus (Brontosaurus excelsus): dinosaur', 'Brontosaurus (Brontosaurus excelsus): dinosaur', 'Brontosaurus (Brontosaurus excelsus): dinosaurie', 'Brontosaurus (Brontosaurus excelsus): Dinosaurier']],
  ['Iguanodon bernissartensis (dinosaur)', ['Iguanodon (Iguanodon bernissartensis): dinosaur', 'Iguanodon (Iguanodon bernissartensis): dinosaur', 'Iguanodon (Iguanodon bernissartensis): dinosaur', 'Iguanodon (Iguanodon bernissartensis): dinosaurie', 'Iguanodon (Iguanodon bernissartensis): Dinosaurier']],
  ['Compsognathus longipes (dinosaur)', ['Compsognathus (Compsognathus longipes): dinosaur', 'Compsognathus (Compsognathus longipes): dinosaur', 'Compsognathus (Compsognathus longipes): dinosaur', 'Compsognathus (Compsognathus longipes): dinosaurie', 'Compsognathus (Compsognathus longipes): Dinosaurier']],
  ['Scelidosaurus harrisonii (dinosaur)', ['Scelidosaurus (Scelidosaurus harrisonii): dinosaur', 'Scelidosaurus (Scelidosaurus harrisonii): dinosaur', 'Scelidosaurus (Scelidosaurus harrisonii): dinosaur', 'Scelidosaurus (Scelidosaurus harrisonii): dinosaurie', 'Scelidosaurus (Scelidosaurus harrisonii): Dinosaurier']],
  ['Hypsilophodon foxii (dinosaur)', ['Hypsilophodon (Hypsilophodon foxii): dinosaur', 'Hypsilophodon (Hypsilophodon foxii): dinosaur', 'Hypsilophodon (Hypsilophodon foxii): dinosaur', 'Hypsilophodon (Hypsilophodon foxii): dinosaurie', 'Hypsilophodon (Hypsilophodon foxii): Dinosaurier']],
  ['Ichthyosaurus communis (fiskeøgle)', ['Fiskeøgle (Ichthyosaurus communis)', 'Fiskeøgle (Ichthyosaurus communis)', 'Ichthyosaur (Ichthyosaurus communis)', 'Fisködla (Ichthyosaurus communis)', 'Fischsaurier (Ichthyosaurus communis)']],
  ['Flygeagame (Draco volans)', [null, 'Firben (Draco volans)', null, 'Ödla (Draco volans)', null]],
  ['Selene setapinnis (fisk)', ['Fisk (Selene setapinnis)', null, null, 'Fisk (Selene setapinnis)', 'Fisch (Selene setapinnis)']],
  ['Megalops cyprinoides: Bloch, plansje 403', ['Fisk (Megalops cyprinoides): Bloch, plansje 403', 'Fisk (Megalops cyprinoides): Bloch, planche 403', null, 'Fisk (Megalops cyprinoides): Bloch, plansch 403', null]],
  ['Caranx hippos: Bloch, plansje 340', ['Fisk (Caranx hippos): Bloch, plansje 340', 'Fisk (Caranx hippos): Bloch, planche 340', null, 'Fisk (Caranx hippos): Bloch, plansch 340', null]],
  ['Bagre bagre: Bloch, plansje 365', ['Malle (Bagre bagre): Bloch, plansje 365', 'Malle (Bagre bagre): Bloch, planche 365', null, 'Mal (Bagre bagre): Bloch, plansch 365', 'Wels (Bagre bagre): Bloch, Tafel 365']],
  ['Stripet multe (Mugil cephalus): Bloch, plansje 396', [null, null, null, 'Multe (Mugil cephalus): Bloch, plansch 396', null]],
  ['Øresnegl (Haliotis tuberculata): flat, med en rad hull', [null, null, null, 'Snäcka (Haliotis tuberculata): platt, med en rad hål', null]],
  ['Neptunea antiqua: stor havsnegl', ['Havsnegl (Neptunea antiqua): stor', null, null, null, null]],
  ['Kronemanet', [null, 'Gople', null, 'Manet', null]],
  ['Dione: vingeribber, sporet etter Holland (1898)', ['Sommerfugl (Dione): vingeribber, sporet etter Holland (1898)', 'Sommerfugl (Dione): vingeribber, sporet efter Holland (1898)', 'Butterfly (Dione): wing veins, traced from Holland (1898)', 'Fjäril (Dione): vingribbor, spårade efter Holland (1898)', 'Schmetterling (Dione): Flügeladern, nachgezeichnet nach Holland (1898)']],
  ['Mecynogea lemniscata: kuppelnett, sporet etter McCook (1889)', ['Edderkopp (Mecynogea lemniscata): kuppelnett, sporet etter McCook (1889)', 'Edderkop (Mecynogea lemniscata): kuppelspind, sporet efter McCook (1889)', null, 'Spindel (Mecynogea lemniscata): kupolnät, kalkerat efter McCook (1889)', 'Spinne (Mecynogea lemniscata): Kuppelnetz, nachgezeichnet nach McCook (1889)']],
];

/** Størrelsen på offline-filen i MB, slik den står på nedlastingsknappen (tests/offline.test.js sier fra når den er feil). */
export const OFFLINE_MB = 71;
