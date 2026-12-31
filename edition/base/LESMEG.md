# Grunnlaget for tegningene

Tegningene fra gamle bøker lå først i UrticaOpenPlot. 31. desember 2026 ble de tatt ut der, og fra da av eies de her.

- **Filene i denne mappen** er verktøyene og hjelpefilene til tegningene, slik de var i UrticaOpenPlot
  (utgave 183c8f15) rett før uttaket. `tools/sync-engine.mjs` bruker dem i stedet for filene med samme navn i
  UrticaOpenPlot, og gjør de samme tilpasningene som før. Skal en tegning endres, endres filen her.
- **`texts.json`** har tekstene på fem språk som bare tegningene bruker, i rekkefølgen norsk, dansk, engelsk, svensk, tysk.
- **Strekene** (`core/<mappe>/<motiv>.bin`), originalbildene (`assets/plates`) og bildene i velgeren og veiledningen
  (`assets/variants`, `docs/guide/thumbs`) ligger på sin vanlige plass og blir stående når motoren hentes på nytt.
- **`core/moved.js`** er annerledes enn i UrticaOpenPlot: der sender den gamle lenker hit, her gjør den ingenting.

Får filene i UrticaOpenPlot en ny form som disse ikke passer med, stopper synkroniseringen eller testene og sier hva det gjelder.
Etter en endring her: `node tools/sync-engine.mjs --from=<UrticaOpenPlot>` og `npm test`.
