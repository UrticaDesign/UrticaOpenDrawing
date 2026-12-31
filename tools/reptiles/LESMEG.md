# Sporing av frosker, øgler, slanger og skilpadder

Python med numpy, scipy, scikit-image, opencv og Pillow.

1. Hent sidene fra Internet Archive til en mappe utenfor kodelageret, én fil per dyr: `<mappe>/<dyr>.jpg`. Bok og blad for hvert dyr står i `plates.py`.
2. `python3 tools/reptiles/build.py <mappe> <dyr>` sporer dyret og omgivelsene hver for seg (ett til tre minutter per dyr) og lager et bilde ved siden av originalen. Bruk to om gangen, ellers går maskinen tom for minne.
3. `python3 tools/reptiles/compare.py <mappe> <ut.png> 1 <dyr> …` viser originalen og tegningen ved siden av hverandre.
4. `python3 tools/reptiles/export.py <mappe> <dyr>` skriver dataene, og `node tools/pack-traced.mjs` pakker dem.

I `plates.py`: `poly` er dyret grovt omrisset for hånd, `white` er dyr uten omgivelser, `keep` er deler der alle strekene skal med. `ink=dict(deep=.8, dark0=.38)` holder på brede, mørke streker som ligger tett, der de ellers ble tegnet som tynne (havlærskilpadde og småsalamander).
