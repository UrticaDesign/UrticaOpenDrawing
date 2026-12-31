// edition/own/reptiles.mjs
// Frosker, salamandere, øgler, slanger og skilpadder etter Thomas Bell (1839 og 1849) og Brehm (1892). Sporet med tools/reptiles/.
const BELL = 'https://archive.org/details/historyofbritish1839bell';
const BELL2 = 'https://archive.org/details/historyofbritish1849bell';
const BREHM = 'https://archive.org/details/brehmstierlebena71892breh';
/** Lenke til siden i skannet. Tallet er bladet i skannet. */
const page = (book, leaf) => `${book}/page/n${leaf - 1}/mode/1up`;
const picture = (nb, da, en, sv, de, url) => [[`Bildet av ${nb} i Internet Archive.`, `Billedet af ${da} i Internet Archive.`, `The picture of the ${en} in the Internet Archive.`, `Bilden av ${sv} i Internet Archive.`, `Das Bild: ${de}, im Internet Archive.`], url];

export default {
  tools: { reptiles: { after: 'mammals' } },
  files: ['core/reptiles', 'core/reptilePlates.js', 'generators/reptiles.js', 'assets/variants/reptiles.webp', 'docs/guide/thumbs/reptiles.jpg', 'tests/reptiles.test.js', 'tools/reptiles'],
  traced: ['reptiles'],
  groups: [{ name: ['Frosker, øgler, slanger og skilpadder', 'Frøer, firben, slanger og skildpadder', 'Frogs, lizards, snakes and turtles', 'Grodor, ödlor, ormar och sköldpaddor', 'Frösche, Echsen, Schlangen und Schildkröten'], theme: 'Dyr', after: 'Pattedyr', tools: ['reptiles'] }],
  names: { reptiles: ['Frosker, øgler og slanger', 'Frøer, firben og slanger', 'Frogs, lizards and snakes', 'Grodor, ödlor och ormar', 'Frösche, Echsen und Schlangen'] },
  descriptions: {
    reptiles: [
      'Hele frosker, padder, salamandere, øgler, slanger og skilpadder, sporet strek for strek fra gamle tresnitt.',
      'Hele frøer, tudser, salamandre, firben, slanger og skildpadder, sporet streg for streg fra gamle træsnit.',
      'Whole frogs, toads, newts, lizards, snakes and turtles, traced line by line from old wood engravings.',
      'Hela grodor, paddor, salamandrar, ödlor, ormar och sköldpaddor, spårade streck för streck från gamla trägravyrer.',
      'Ganze Frösche, Kröten, Molche, Echsen, Schlangen und Schildkröten, Strich für Strich nach alten Holzstichen gezeichnet.',
    ],
  },
  latin: {
    reptiles: {
      frog: 'Rana temporaria', toad: 'Bufo bufo', natterjack: 'Epidalea calamita', edible: 'Pelophylax esculentus', treefrog: 'Hyla arborea',
      newt: 'Triturus cristatus', smoothnewt: 'Lissotriton vulgaris', palmate: 'Lissotriton helveticus', firesalamander: 'Salamandra salamandra',
      sand: 'Lacerta agilis', viviparous: 'Zootoca vivipara', slowworm: 'Anguis fragilis',
      adder: 'Vipera berus', grass: 'Natrix helvetica', smoothsnake: 'Coronella austriaca',
      pondturtle: 'Emys orbicularis', tortoise: 'Testudo hermanni', hawksbill: 'Eretmochelys imbricata', leather: 'Dermochelys coriacea',
    },
  },
  variants: { reptiles: 'species' },
  variantGroups: {
    reptiles: [
      [['Frosker og padder', 'Frøer og tudser', 'Frogs and toads', 'Grodor och paddor', 'Frösche und Kröten'], ['frog', 'toad', 'natterjack', 'edible', 'treefrog']],
      [['Salamandere', 'Salamandre', 'Newts and salamanders', 'Salamandrar', 'Molche und Salamander'], ['newt', 'smoothnewt', 'palmate', 'firesalamander']],
      [['Øgler', 'Firben', 'Lizards', 'Ödlor', 'Echsen'], ['sand', 'viviparous', 'slowworm']],
      ['Slanger', ['adder', 'grass', 'smoothsnake']],
      [['Skilpadder', 'Skildpadder', 'Turtles', 'Sköldpaddor', 'Schildkröten'], ['pondturtle', 'tortoise', 'hawksbill', 'leather']],
    ],
  },
  fields: { reptiles: ['species', 'reptileGround', 'tracePreset', 'traceJoin', 'traceDetail', 'traceDark', 'reptileSizePct'] },
  dice: {
    reptiles: {
      sets: [
        { species: { of: ['frog', 'edible', 'treefrog', 'newt', 'smoothnewt', 'palmate', 'sand', 'viviparous', 'slowworm', 'adder'] }, reptileGround: false, tracePreset: 'faithful', traceDetail: 0, traceDark: 0 },
        // De tetteste tegningene blir for svarte på et stående ark uten litt lysere mørke partier
        { species: { of: ['toad', 'natterjack', 'grass', 'pondturtle', 'hawksbill', 'leather'] }, reptileGround: false, tracePreset: 'faithful', traceDetail: 0, traceDark: 50 },
        { species: { of: ['frog', 'edible', 'sand', 'adder', 'viviparous'] }, reptileGround: true, tracePreset: 'faithful', traceDetail: 0, traceDark: 0 },
        { species: { of: ['frog', 'sand', 'adder', 'grass', 'viviparous', 'treefrog', 'newt'] }, reptileGround: false, tracePreset: 'sketch', traceJoin: 60, traceDetail: 40, traceDark: 60 },
      ],
    },
  },
  texts: [
    ['Vanlig frosk', 'Butsnudet frø', 'Common frog', 'Vanlig groda', 'Grasfrosch'],
    ['Vanlig frosk med omgivelser', 'Butsnudet frø med omgivelser', 'Common frog with surroundings', 'Vanlig groda med omgivning', 'Grasfrosch mit Umgebung'],
    ['Nordpadde', 'Skrubtudse', 'Common toad', 'Vanlig padda', 'Erdkröte'],
    ['Strandpadde', 'Strandtudse', 'Natterjack toad', 'Strandpadda', 'Kreuzkröte'],
    ['Hybridfrosk', 'Grøn frø', 'Edible frog', 'Ätlig groda', 'Teichfrosch'],
    ['Løvfrosk', 'Løvfrø', 'European tree frog', 'Lövgroda', 'Laubfrosch'],
    ['Storsalamander', 'Stor vandsalamander', 'Great crested newt', 'Större vattensalamander', 'Kammmolch'],
    ['Småsalamander', 'Lille vandsalamander', 'Smooth newt', 'Mindre vattensalamander', 'Teichmolch'],
    ['Trådsalamander', 'Vandsalamander', 'Palmate newt', 'Trådsalamander', 'Fadenmolch'],
    ['Ildsalamander', 'Ildsalamander', 'Fire salamander', 'Eldsalamander', 'Feuersalamander'],
    ['Sandfirfisle', 'Markfirben', 'Sand lizard', 'Sandödla', 'Zauneidechse'],
    ['Nordfirfisle', 'Skovfirben', 'Common lizard', 'Skogsödla', 'Waldeidechse'],
    ['Stålorm', 'Stålorm', 'Slow worm', 'Kopparödla', 'Blindschleiche'],
    'Hoggorm',
    ['Vestlig buorm', 'Snog', 'Barred grass snake', 'Snok', 'Barrenringelnatter'],
    ['Slettsnok', 'Glatsnog', 'Smooth snake', 'Hasselsnok', 'Schlingnatter'],
    ['Europeisk kjerrskilpadde', 'Europæisk sumpskildpadde', 'European pond turtle', 'Kärrsköldpadda', 'Europäische Sumpfschildkröte'],
    'Gresk landskilpadde', 'Karett', 'Havlærskilpadde',
  ],
  credits: {
    reptiles: [
      [['Thomas Bell: «A History of British Reptiles» (1839), skannet for Internet Archive. Opphavsretten er utløpt. Strekene er sporet strek for strek fra skannene av tresnittene, og et lite bilde av hver original følger med programmet.',
        'Thomas Bell: »A History of British Reptiles« (1839), skannet til Internet Archive. Ophavsretten er udløbet. Stregerne er sporet streg for streg fra skanningerne af træsnittene, og et lille billede af hver original følger med programmet.',
        'Thomas Bell: “A History of British Reptiles” (1839), scanned for the Internet Archive. Out of copyright. The strokes are traced one by one from the scans of the wood engravings, and a small picture of each original comes with the program.',
        'Thomas Bell: ”A History of British Reptiles” (1839), skannad för Internet Archive. Upphovsrätten har gått ut. Strecken är kalkerade streck för streck från skanningarna av trägravyrerna, och en liten bild av varje original följer med programmet.',
        'Thomas Bell: „A History of British Reptiles“ (1839), gescannt für das Internet Archive. Das Urheberrecht ist abgelaufen. Die Striche sind einzeln von den Scans der Holzstiche abgepaust, und ein kleines Bild jedes Originals liegt dem Programm bei.'], BELL],
      picture('vanlig frosk', 'butsnudet frø', 'common frog', 'vanlig groda', 'Grasfrosch', page(BELL, 110)),
      picture('nordpadde', 'skrubtudse', 'common toad', 'vanlig padda', 'Erdkröte', page(BELL, 131)),
      picture('strandpadde', 'strandtudse', 'natterjack toad', 'strandpadda', 'Kreuzkröte', page(BELL, 142)),
      picture('hybridfrosk', 'grøn frø', 'edible frog', 'ätlig groda', 'Teichfrosch', page(BELL, 130)),
      picture('storsalamander', 'stor vandsalamander', 'great crested newt', 'större vattensalamander', 'Kammmolch', page(BELL, 145)),
      picture('sandfirfisle', 'markfirben', 'sand lizard', 'sandödla', 'Zauneidechse', page(BELL, 43)),
      picture('nordfirfisle', 'skovfirben', 'common lizard', 'skogsödla', 'Waldeidechse', page(BELL, 58)),
      picture('stålorm', 'stålorm', 'slow worm', 'kopparödla', 'Blindschleiche', page(BELL, 65)),
      picture('hoggorm', 'hugorm', 'adder', 'huggorm', 'Kreuzotter', page(BELL, 93)),
      [['Bildet av buorm i Internet Archive. Boken kaller den Natrix torquata. Buormene i Storbritannia regnes siden 2017 som en egen art, Natrix helvetica. Den har mørke striper på sidene. Buormen i Norden er Natrix natrix.',
        'Billedet af snog i Internet Archive. Bogen kalder den Natrix torquata. Snogene i Storbritannien regnes siden 2017 som en egen art, Natrix helvetica. Den har mørke striber på siderne. Snogen i Norden er Natrix natrix.',
        'The picture of the grass snake in the Internet Archive. The book calls it Natrix torquata. Since 2017 the grass snakes of Great Britain have counted as a species of their own, Natrix helvetica. It has dark bars along the sides. The Nordic grass snake is Natrix natrix.',
        'Bilden av snok i Internet Archive. Boken kallar den Natrix torquata. Snokarna i Storbritannien räknas sedan 2017 som en egen art, Natrix helvetica. Den har mörka band på sidorna. Snoken i Norden är Natrix natrix.',
        'Das Bild der Ringelnatter im Internet Archive. Das Buch nennt sie Natrix torquata. Die Ringelnattern Großbritanniens gelten seit 2017 als eigene Art, Natrix helvetica. Sie hat dunkle Barren an den Seiten. Die nordische Ringelnatter ist Natrix natrix.'], page(BELL, 73)],
      picture('karett', 'ægte karetteskildpadde', 'hawksbill turtle', 'karettsköldpadda', 'Echte Karettschildkröte', page(BELL, 27)),
      picture('havlærskilpadde', 'havlæderskildpadde', 'leatherback turtle', 'havslädersköldpadda', 'Lederschildkröte', page(BELL, 37)),
      [['Thomas Bell: «A History of British Reptiles», 2. utgave (1849), skannet for Internet Archive. Opphavsretten er utløpt. Småsalamander og trådsalamander er sporet fra denne utgaven.',
        'Thomas Bell: »A History of British Reptiles«, 2. udgave (1849), skannet til Internet Archive. Ophavsretten er udløbet. Lille vandsalamander og Lissotriton helveticus er sporet fra denne udgave.',
        'Thomas Bell: “A History of British Reptiles”, 2nd edition (1849), scanned for the Internet Archive. Out of copyright. The smooth newt and the palmate newt are traced from this edition.',
        'Thomas Bell: ”A History of British Reptiles”, 2:a upplagan (1849), skannad för Internet Archive. Upphovsrätten har gått ut. Mindre vattensalamander och trådsalamander är kalkerade från denna upplaga.',
        'Thomas Bell: „A History of British Reptiles“, 2. Auflage (1849), gescannt für das Internet Archive. Das Urheberrecht ist abgelaufen. Teichmolch und Fadenmolch sind nach dieser Auflage abgepaust.'], BELL2],
      picture('småsalamander', 'lille vandsalamander', 'smooth newt', 'mindre vattensalamander', 'Teichmolch', page(BELL2, 173)),
      picture('trådsalamander', 'Lissotriton helveticus', 'palmate newt', 'trådsalamander', 'Fadenmolch', page(BELL2, 184)),
      [['Alfred Brehm: «Brehms Tierleben», 3. utgave, bind 7 (1892), skannet for Internet Archive. Opphavsretten er utløpt. Løvfrosk, ildsalamander, slettsnok, europeisk kjerrskilpadde og gresk landskilpadde er sporet strek for strek fra skannene av tresnittene.',
        'Alfred Brehm: »Brehms Tierleben«, 3. udgave, bind 7 (1892), skannet til Internet Archive. Ophavsretten er udløbet. Løvfrø, ildsalamander, glatsnog, europæisk sumpskildpadde og græsk landskildpadde er sporet streg for streg fra skanningerne af træsnittene.',
        'Alfred Brehm: “Brehms Tierleben”, 3rd edition, volume 7 (1892), scanned for the Internet Archive. Out of copyright. The European tree frog, fire salamander, smooth snake, European pond turtle and Hermann’s tortoise are traced stroke by stroke from the scans of the wood engravings.',
        'Alfred Brehm: ”Brehms Tierleben”, 3:e upplagan, band 7 (1892), skannad för Internet Archive. Upphovsrätten har gått ut. Lövgroda, eldsalamander, hasselsnok, kärrsköldpadda och grekisk landsköldpadda är kalkerade streck för streck från skanningarna av trägravyrerna.',
        'Alfred Brehm: „Brehms Tierleben“, 3. Auflage, Band 7 (1892), gescannt für das Internet Archive. Das Urheberrecht ist abgelaufen. Laubfrosch, Feuersalamander, Schlingnatter, Europäische Sumpfschildkröte und Griechische Landschildkröte sind Strich für Strich von den Scans der Holzstiche abgepaust.'], BREHM],
      picture('løvfrosk', 'løvfrø', 'European tree frog', 'lövgroda', 'Laubfrosch', page(BREHM, 782)),
      picture('ildsalamander', 'ildsalamander', 'fire salamander', 'eldsalamander', 'Feuersalamander', page(BREHM, 813)),
      picture('slettsnok', 'glatsnog', 'smooth snake', 'hasselsnok', 'Schlingnatter', page(BREHM, 320)),
      picture('europeisk kjerrskilpadde', 'europæisk sumpskildpadde', 'European pond turtle', 'kärrsköldpadda', 'Europäische Sumpfschildkröte', page(BREHM, 623)),
      [['Bildet av gresk landskilpadde i Internet Archive. Boken kaller den Testudo graeca, men beskriver et delt skjold over halen, som er kjennetegnet på arten som i dag heter Testudo hermanni.',
        'Billedet af græsk landskildpadde i Internet Archive. Bogen kalder den Testudo graeca, men beskriver et delt skjold over halen, som er kendetegnet for den art, der i dag hedder Testudo hermanni.',
        'The picture of Hermann’s tortoise in the Internet Archive. The book calls it Testudo graeca, but describes a divided shield above the tail, the mark of the species now called Testudo hermanni.',
        'Bilden av grekisk landsköldpadda i Internet Archive. Boken kallar den Testudo graeca men beskriver en delad sköld ovanför svansen, som är kännetecknet för den art som i dag heter Testudo hermanni.',
        'Das Bild der Griechischen Landschildkröte im Internet Archive. Das Buch nennt sie Testudo graeca, beschreibt aber einen geteilten Schild über dem Schwanz, das Kennzeichen der Art, die heute Testudo hermanni heißt.'], page(BREHM, 648)],
      [['Store norske leksikon: amfibier og krypdyr i Norge. Fakta: norske navn på artene.', 'Store norske leksikon: padder og krybdyr i Norge. Fakta: norske navne på arterne.', 'Store norske leksikon: amphibians and reptiles in Norway. Facts: Norwegian names of the species.', 'Store norske leksikon: groddjur och kräldjur i Norge. Fakta: norska namn på arterna.', 'Store norske leksikon: Amphibien und Reptilien in Norwegen. Fakten: norwegische Namen der Arten.'], 'https://snl.no/Amfibier_og_krypdyr_i_Norge'],
      [['Store norske leksikon: buorm. Fakta: den vestlige buormen er en egen art.', 'Store norske leksikon: snog. Fakta: den vestlige snog er en egen art.', 'Store norske leksikon: grass snake. Facts: the western grass snake is a species of its own.', 'Store norske leksikon: snok. Fakta: den västliga snoken är en egen art.', 'Store norske leksikon: Ringelnatter. Fakten: Die westliche Ringelnatter ist eine eigene Art.'], 'https://snl.no/buorm'],
    ],
  },
};
