# UrticaOpenDrawing

Tegninger for penplotter, sporet strek for strek fra gamle bøker og plansjer: fugler, planter, skjell, havdyr, pattedyr, skjeletter og helleristninger. Velg en tegning, juster den og last ned en plotteklar SVG i millimeter. Programmet kjører i nettleseren, på norsk, dansk, engelsk, svensk og tysk.

Mønstre, kart og foto til tegning finnes i søsterprogrammet [UrticaOpenPlot](https://urticadesign.github.io/UrticaOpenPlot/).

Kildene til hver tegning står i programmet, under «Om tegningen» og «Takk og kilder».

## Slik er det bygget

Motoren (penner, papir, nedlasting, språk) og de sporede tegningene hentes fra UrticaOpenPlot, så en forbedring der også kan komme hit. Det som er eget for dette programmet, står i `edition/`:

| Fil | Innhold |
|---|---|
| `edition/config.mjs` | hvilke tegninger som er med, gruppene i velgeren og egne tekster |
| `edition/edition.js` | tar bort valgene som ikke er sporet fra gamle bilder |
| `edition/firstVisit.js` | henter språk, penner og papir fra UrticaOpenPlot første gang |
| `edition/engine.json` | hvilken utgave av UrticaOpenPlot filene kom fra, og listen over dem |

Filene i listen skal ikke rettes her. Rett dem i UrticaOpenPlot og hent på nytt:

```
node tools/sync-engine.mjs --from=../UrticaOpenPlot
npm test
```

Offline-filen bygges av GitHub når `main` endres, og skal ikke lagres i kodelageret.

## Lisens

GPL-3.0, © 2026 Urtica design.

## Brukerveiledningen

Kildene står i `edition/guide/<språk>.md`, med samme oppbygning på alle fem språk. Knappenavn skrives som `[[norsk navn]]` og hentes fra språkfilene.
Etter en endring: `node tools/build-guide.mjs` (PDF-ene i `assets/guide`), så `node tools/build-sw.mjs`. Skjermbildene lages med `node tools/build-guide-images.mjs shots`.
