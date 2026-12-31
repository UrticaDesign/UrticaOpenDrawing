# UrticaOpenDrawing

Tegninger for penplotter, sporet strek for strek fra gamle bøker og plansjer: fugler, planter, skjell, havdyr, pattedyr, frosker, øgler, slanger, skjeletter og helleristninger. Velg en tegning, juster den og last ned en plotteklar SVG i millimeter. Programmet kjører i nettleseren, på norsk, dansk, engelsk, svensk og tysk.

Mønstre, kart og foto til tegning finnes i søsterprogrammet [UrticaOpenPlot](https://urticadesign.github.io/UrticaOpenPlot/).

Kildene til hver tegning står i programmet, under «Om tegningen» og «Takk og kilder».

## Slik er det bygget

Motoren (penner, papir, nedlasting, språk) hentes fra UrticaOpenPlot, så en forbedring der også kan komme hit. Tegningene, strekene og originalbildene eies her: de ble tatt ut av UrticaOpenPlot 31. desember 2026. Det som er eget for dette programmet, står i `edition/`:

| Fil | Innhold |
|---|---|
| `edition/config.mjs` | hvilke tegninger som er med, gruppene i velgeren og egne tekster |
| `edition/own/<tema>.mjs` | nye tegninger som bare finnes her, med navn, kilder og grupper. En fil per tema, forklart i `edition/own.mjs` |
| `edition/edition.js` | tar bort valgene som ikke er sporet fra gamle bilder |
| `edition/firstVisit.js` | henter språk, penner og papir fra UrticaOpenPlot første gang |
| `edition/strokePack.js`, `edition/strokeFiles.js` | pakker, leser og pakker ut strekene |
| `edition/base/` | verktøyene til tegningene som kom fra UrticaOpenPlot, og tekstene deres. Rettes her, se `edition/base/LESMEG.md` |
| `tools/*.py`, `tools/birds/`, `tools/mammals/`, … | skriptene tegningene er sporet med |
| `edition/engine.json` | hvilken utgave av UrticaOpenPlot filene kom fra, og listen over dem |

Filene i listen skal ikke rettes der de ligger. Er filen i `edition/base/` eller `edition/own/`, rettes den der. Ellers rettes den i UrticaOpenPlot. Hent så på nytt:

```
node tools/sync-engine.mjs --from=../UrticaOpenPlot
npm test
```

## Legge til en ny tegning

Nye tegninger legges rett inn her, ikke i UrticaOpenPlot. `edition/own/reptiles.mjs` er et eksempel.

1. Legg verktøyet i `generators/`, eventuell hjelpekode i `core/` og strekene i `core/<mappe>/<motiv>.js`.
2. Skriv `edition/own/<tema>.mjs` med navn på fem språk, latinske navn, kilder med lenke, grupper og listen over filene. Temaet kan også legge arter til et verktøy som finnes fra før.
3. Kjør `node tools/pack-traced.mjs`. Se etter flekker i bakgrunnen med `node tools/clean-traces.mjs <mappe>/<motiv> --places`, og ta dem bort med `--write` (en ny mappe legges til i `FOLDERS` i skriptet). Hent så motoren på nytt (over), og lag bildene med `node tools/build-guide-images.mjs thumbs only=<id>` og `variants missing`.
4. Bygg veiledningen, kjør `node tools/build-sw.mjs` og `npm test`.

Skal en kopiert fil være annerledes her, legges den i `edition/own/` på samme sti. Da brukes den i stedet for den fra UrticaOpenPlot.

## Strekene ligger pakket

Hver tegning er en egen fil, `core/<mappe>/<motiv>.bin`, som er pakket uten tap og pakkes ut først når noen velger den. Pakkingen skjer av seg selv når motoren hentes. Ellers:

```
node tools/pack-traced.mjs                                # pakker nye core/<mappe>/<motiv>.js
node tools/pack-traced.mjs --unpack=core/birds/tufted.bin # gjør en fil lesbar igjen, til arbeid med sporingen
node tools/pack-traced.mjs --check                        # ser at innholdet er det som ble pakket
```

Hvor skanningen til hver tegning kommer fra, står i `edition/strokes.json`.

Offline-filen bygges av GitHub når `main` endres, og skal ikke lagres i kodelageret.

## Lisens

GPL-3.0, © 2026 Urtica design.

## Brukerveiledningen

Som PDF: [norsk](https://github.com/UrticaDesign/UrticaOpenDrawing/blob/main/assets/guide/UrticaOpenDrawing-Brukerveiledning.pdf), [dansk](https://github.com/UrticaDesign/UrticaOpenDrawing/blob/main/assets/guide/UrticaOpenDrawing-Brugervejledning.pdf), [svensk](https://github.com/UrticaDesign/UrticaOpenDrawing/blob/main/assets/guide/UrticaOpenDrawing-Bruksanvisning.pdf), [engelsk](https://github.com/UrticaDesign/UrticaOpenDrawing/blob/main/assets/guide/UrticaOpenDrawing-User-guide.pdf) og [tysk](https://github.com/UrticaDesign/UrticaOpenDrawing/blob/main/assets/guide/UrticaOpenDrawing-Benutzeranleitung.pdf).

Kildene står i `edition/guide/<språk>.md`, med samme oppbygning på alle fem språk. Knappenavn skrives som `[[norsk navn]]` og hentes fra språkfilene.
Etter en endring: `node tools/build-guide.mjs` (PDF-ene i `assets/guide`, med kopier på de gamle filnavnene så eldre lenker virker), så `node tools/build-sw.mjs`. Skjermbildene lages med `node tools/build-guide-images.mjs shots`.
