// Laget av tools/build-sw.mjs. Ikke rediger for hånd.
// Tjenestearbeider for UrticaOpenDrawing som installert nett-app: lagrer programfilene i nettleseren,
// så appen starter og virker uten nett. Ingenting sendes noe sted; filene hentes bare fra der appen ligger.
const VERSION = 'af6685825f91';
const CACHE = 'urtica-opendrawing-' + VERSION;
const RUNTIME = 'urtica-opendrawing-data';
// Veiledningen (PDF) ligger i et eget lager og hentes bare på nytt når den er endret
const GUIDE = 'urtica-opendrawing-guide-490a292d5f41';
const GUIDES = ["assets/guide/veiledning-nb.pdf",
  "assets/guide/vejledning-da.pdf",
  "assets/guide/guide-en.pdf",
  "assets/guide/vagledning-sv.pdf",
  "assets/guide/anleitung-de.pdf"];
const FILES = ["./",
  "index.html",
  "style.css",
  "sketch.js",
  "feedback.config.js",
  "manifest.webmanifest",
  "LICENSE",
  "core/advShade.js",
  "core/algoPicker.js",
  "core/artDemo.js",
  "core/audioLoader.js",
  "core/audioSampler.js",
  "core/backgroundCut.js",
  "core/bark.js",
  "core/basicFields.js",
  "core/beetleTracks.js",
  "core/birdPlates.js",
  "core/blockLetters.js",
  "core/boneShade.js",
  "core/borders.js",
  "core/bulbCut.js",
  "core/carving.js",
  "core/carvingPlates/holland87.js",
  "core/carvingPlates/mccook154.js",
  "core/carvingPlates/meyer26a.js",
  "core/carvingPlates/meyer26b.js",
  "core/carvingPlates/meyer33.js",
  "core/carvingPlates/newman17.js",
  "core/carvingPlates/newman193.js",
  "core/carvingPlates/newman207.js",
  "core/carvingPlates/newman23.js",
  "core/carvingPlates/newman249.js",
  "core/carvingPlates/newman41.js",
  "core/carvingPlates/salin567.js",
  "core/carvingPlates/salin607.js",
  "core/carvingPlates.js",
  "core/centerline.js",
  "core/charcoalView.js",
  "core/cleanDemo.js",
  "core/clipper.js",
  "core/closeGaps.js",
  "core/coastFix.js",
  "core/cobbles.js",
  "core/coinMotifs.js",
  "core/colorHelp.js",
  "core/colorWheel.js",
  "core/combs.js",
  "core/cones.js",
  "core/connectDetails.js",
  "core/convex.js",
  "core/crackNet.js",
  "core/crazing.js",
  "core/crowding.js",
  "core/crs.js",
  "core/cultureDemo.js",
  "core/culturePhoto.js",
  "core/customShape.js",
  "core/cutDemo.js",
  "core/demTiles.js",
  "core/designCheck.js",
  "core/designVersions.js",
  "core/diceRecipes.js",
  "core/download.js",
  "core/echinoParts.js",
  "core/echoRings.js",
  "core/edgeTrace.js",
  "core/elevation.js",
  "core/endgrainDemo.js",
  "core/exhibit.js",
  "core/exporters.js",
  "core/faces.js",
  "core/feathers.js",
  "core/ferns.js",
  "core/fillEngine.js",
  "core/fitMargins.js",
  "core/fold.js",
  "core/followDesign.js",
  "core/frame.js",
  "core/geoProjection.js",
  "core/gills.js",
  "core/gisExport.js",
  "core/gisImport.js",
  "core/globalFill.js",
  "core/glyphText.js",
  "core/gradualCopies.js",
  "core/gradualDetail.js",
  "core/graining.js",
  "core/gridSpots.js",
  "core/halo.js",
  "core/handDrawn.js",
  "core/handHatch.js",
  "core/handShade.js",
  "core/handStrokes.js",
  "core/harmonize.js",
  "core/harmony.js",
  "core/hatchPicture.js",
  "core/heightField.js",
  "core/i18n.js",
  "core/i18nDom.js",
  "core/imageAnalysis.js",
  "core/imageColors.js",
  "core/imageEraser.js",
  "core/imageFilters.js",
  "core/imageLoader.js",
  "core/imagePalette.js",
  "core/imageSampler.js",
  "core/imageStore.js",
  "core/inkBlot.js",
  "core/jellyfish.js",
  "core/keyProfiles.js",
  "core/knockout.js",
  "core/knotFill.js",
  "core/langPick.js",
  "core/langUse.js",
  "core/latinNames.js",
  "core/lattice.js",
  "core/layerDistribution.js",
  "core/layerFill.js",
  "core/leafDemo.js",
  "core/leafSheet.js",
  "core/leafVeins.js",
  "core/lichens.js",
  "core/light.js",
  "core/lineArtCheck.js",
  "core/lineEdits.js",
  "core/lineEraser.js",
  "core/lineInk.js",
  "core/lineTidy.js",
  "core/localData.js",
  "core/longGrain.js",
  "core/looseStrokes.js",
  "core/machine.js",
  "core/makerspace.js",
  "core/mammalPlates.js",
  "core/mapAreas.js",
  "core/mapContext.js",
  "core/mapFetcher.js",
  "core/mapFiles.js",
  "core/mapGeometry.js",
  "core/mapLabels.js",
  "core/mapPresets.js",
  "core/mapZoom.js",
  "core/marbling.js",
  "core/marchingSquares.js",
  "core/mesh3d.js",
  "core/miniseed.js",
  "core/mobileLayout.js",
  "core/moduleName.js",
  "core/motifs.js",
  "core/naturalDemo.js",
  "core/naturePattern.js",
  "core/nettles.js",
  "core/nodeTool.js",
  "core/noise.js",
  "core/oldFill.js",
  "core/oneLine.js",
  "core/optimizer.js",
  "core/osmData.js",
  "core/overlap.js",
  "core/ownFill.js",
  "core/paintKeyBox.js",
  "core/paintKeys.js",
  "core/paintScenes.js",
  "core/paintSegment.js",
  "core/paintedMarble.js",
  "core/paper.js",
  "core/paperTurn.js",
  "core/pastePaper.js",
  "core/pdfExporter.js",
  "core/penInfo.js",
  "core/penProfile.js",
  "core/penRoute.js",
  "core/penSets.js",
  "core/penTypes.js",
  "core/photoCells.js",
  "core/photoClean.js",
  "core/photoDialog.js",
  "core/photoLines.js",
  "core/photoPlace.js",
  "core/photoSurface.js",
  "core/pipeline.js",
  "core/placedDesign.js",
  "core/plank.js",
  "core/plankDemo.js",
  "core/plotCheck.js",
  "core/plotExtras.js",
  "core/plotFix.js",
  "core/plotSim.js",
  "core/plotters.js",
  "core/pmtiles.js",
  "core/pngDpi.js",
  "core/polyline.js",
  "core/preciseLines.js",
  "core/presetManager.js",
  "core/prng.js",
  "core/proportions.js",
  "core/ranges.js",
  "core/raster.js",
  "core/realStatues.js",
  "core/recentTools.js",
  "core/relevance.js",
  "core/relief.js",
  "core/resetAll.js",
  "core/ringTrace.js",
  "core/rock.js",
  "core/rockArt.js",
  "core/rockPlates/tegneby.js",
  "core/rockPlates.js",
  "core/safePreset.js",
  "core/safeSvg.js",
  "core/sashiko.js",
  "core/scatter.js",
  "core/seaPlates.js",
  "core/seaUrchins.js",
  "core/seedDemo.js",
  "core/seedHeads.js",
  "core/seismicFetch.js",
  "core/seismicStations.js",
  "core/seismicTrace.js",
  "core/series.js",
  "core/settings.js",
  "core/shade.js",
  "core/shadeIdeas.js",
  "core/shadeIdeasDialog.js",
  "core/shadeStyles.js",
  "core/shapes.js",
  "core/shareCode.js",
  "core/shareInfo.js",
  "core/shells.js",
  "core/shibori.js",
  "core/signature.js",
  "core/skeletonBones.js",
  "core/skeletonPlates.js",
  "core/skeletons.js",
  "core/skewDemo.js",
  "core/sliderScale.js",
  "core/spatialHash.js",
  "core/speech.js",
  "core/spiderWeb.js",
  "core/splitPhoto.js",
  "core/splitPlot.js",
  "core/sqliteReader.js",
  "core/stageEdits.js",
  "core/starts.js",
  "core/statueData/bust.js",
  "core/statueData/column.js",
  "core/statueData/head.js",
  "core/statueData/horse.js",
  "core/statueData/kouros.js",
  "core/statueData/owl.js",
  "core/stoneSlab.js",
  "core/straighten.js",
  "core/strokeEffects.js",
  "core/strokeFont.js",
  "core/strokeForm.js",
  "core/succulents.js",
  "core/surface3d.js",
  "core/surfaceDemo.js",
  "core/svgExporter.js",
  "core/symmetry.js",
  "core/textDemo.js",
  "core/themes.js",
  "core/thinDemo.js",
  "core/thinSection.js",
  "core/threadSvg.js",
  "core/tiles.js",
  "core/toneBrush.js",
  "core/toolHelp.js",
  "core/tracedData.js",
  "core/tracedDrawing.js",
  "core/tracedLeaves.js",
  "core/tracedPlate.js",
  "core/tracedShells.js",
  "core/treeDemo.js",
  "core/treeFiction.js",
  "core/treeGrow.js",
  "core/treePhoto.js",
  "core/tube.js",
  "core/uiLevel.js",
  "core/undoKeeper.js",
  "core/variantThumbs.js",
  "core/variants.js",
  "core/vectorImport.js",
  "core/vectorTiles.js",
  "core/veinPhoto.js",
  "core/version.js",
  "core/water.js",
  "core/weave.js",
  "core/webDemo.js",
  "core/webPhoto.js",
  "core/wildPlants.js",
  "core/wings.js",
  "core/woodDetails.js",
  "core/woodFiction.js",
  "core/woodGrain.js",
  "core/worker.js",
  "core/workerClient.js",
  "core/zip.js",
  "generators/about.js",
  "generators/birds.js",
  "generators/catalog.js",
  "generators/celticKnot.js",
  "generators/connectedSketch.js",
  "generators/credits.js",
  "generators/edition.js",
  "generators/ferns.js",
  "generators/firstVisit.js",
  "generators/index.js",
  "generators/jellyfish.js",
  "generators/leafVeins.js",
  "generators/mammals.js",
  "generators/mapFromImage.js",
  "generators/moduleIndex.js",
  "generators/nettles.js",
  "generators/oldPlates.js",
  "generators/penTest.js",
  "generators/poster.js",
  "generators/rockArt.js",
  "generators/seaLife.js",
  "generators/seedHeads.js",
  "generators/shells.js",
  "generators/skeletons.js",
  "generators/spiderWeb.js",
  "generators/textFrame.js",
  "generators/treeCrown.js",
  "generators/wildPlants.js",
  "generators/wings.js",
  "generators/woodCarving.js",
  "generators/woodPhoto.js",
  "i18n/da.js",
  "i18n/de.js",
  "i18n/en.js",
  "i18n/keys.js",
  "i18n/nb.js",
  "i18n/sv.js",
  "vendor/opentype.mjs",
  "vendor/p5.min.js",
  "vendor/qrcode.mjs",
  "assets/icon/UrticaOpenDrawing-180.png",
  "assets/icon/UrticaOpenDrawing-192.png",
  "assets/icon/UrticaOpenDrawing-256.png",
  "assets/icon/UrticaOpenDrawing-32.png",
  "assets/icon/UrticaOpenDrawing-512.png",
  "assets/icon/UrticaOpenDrawing.ico",
  "docs/guide/thumbs/birds.jpg",
  "docs/guide/thumbs/ferns.jpg",
  "docs/guide/thumbs/jellyfish.jpg",
  "docs/guide/thumbs/leafVeins.jpg",
  "docs/guide/thumbs/mammals.jpg",
  "docs/guide/thumbs/nettles.jpg",
  "docs/guide/thumbs/oldPlates.jpg",
  "docs/guide/thumbs/penTest.jpg",
  "docs/guide/thumbs/poster.jpg",
  "docs/guide/thumbs/rockArt.jpg",
  "docs/guide/thumbs/seaLife.jpg",
  "docs/guide/thumbs/seedHeads.jpg",
  "docs/guide/thumbs/shells.jpg",
  "docs/guide/thumbs/skeletons.jpg",
  "docs/guide/thumbs/spiderWeb.jpg",
  "docs/guide/thumbs/wildPlants.jpg",
  "docs/guide/thumbs/wings.jpg",
  "docs/guide/thumbs/woodCarving.jpg",
  "assets/variants/birds.webp",
  "assets/variants/ferns.webp",
  "assets/variants/jellyfish.webp",
  "assets/variants/leafVeins.webp",
  "assets/variants/mammals.webp",
  "assets/variants/nettles.webp",
  "assets/variants/oldPlates.webp",
  "assets/variants/penTest.webp",
  "assets/variants/poster.webp",
  "assets/variants/rockArt.webp",
  "assets/variants/seaLife.webp",
  "assets/variants/seedHeads.webp",
  "assets/variants/shells.webp",
  "assets/variants/skeletons.webp",
  "assets/variants/spiderWeb.webp",
  "assets/variants/wildPlants.webp",
  "assets/variants/wings.webp",
  "assets/variants/woodCarving.webp",
  "assets/urtica-design-logo.png"];
// Kartfilene med kode av innholdet: de lagres når et område brukes, og bare så lenge innholdet er det samme
const MAPS = {};
// Strekene i de sporede tegningene, også med kode av innholdet. De har sitt eget lager, som følger med til neste utgave
const TRACED_CACHE = 'urtica-opendrawing-traced';
const TRACED = {"core/birds/blackbird.js":"27d7ce288363",
  "core/birds/bluetit.js":"0e95634761dc",
  "core/birds/bullfinch.js":"be3c777bdc26",
  "core/birds/chaffinch.js":"53e8c1803b4c",
  "core/birds/crow.js":"4a72c100b8c4",
  "core/birds/eagleowl.js":"492b4d5f65f0",
  "core/birds/greattit.js":"59e7d6ba601e",
  "core/birds/gull.js":"176940214a70",
  "core/birds/heron.js":"5de9832f127e",
  "core/birds/lapwing.js":"fd9deadd2024",
  "core/birds/magpie.js":"ee0b33686f1d",
  "core/birds/mallard.js":"1ff95dd274a3",
  "core/birds/muteswan.js":"46ca8e8f5dd3",
  "core/birds/oystercatcher.js":"e7bc5569010e",
  "core/birds/raven.js":"eaa193b039b9",
  "core/birds/robin.js":"fa3f6636c2e6",
  "core/birds/sparrow.js":"375465dd6b31",
  "core/birds/starling.js":"0627099f8f67",
  "core/birds/stockdove.js":"034fa8632568",
  "core/birds/swallow.js":"8bedf4b6e64e",
  "core/birds/tufted.js":"e5b1da96e6d6",
  "core/birds/wagtail.js":"4e6fd196af28",
  "core/birds/woodpecker.js":"af099a5897a3",
  "core/birds/woodpigeon.js":"1ea1ea02fe8f",
  "core/birds/wren.js":"120fb9c75f88",
  "core/jellyfishPlates/aurelia.js":"3d772425816d",
  "core/jellyfishPlates/aureliaUnder.js":"6793860193ad",
  "core/jellyfishPlates/cyanea.js":"14711427ecfc",
  "core/jellyfishPlates/periphylla.js":"e7c6a7c07c89",
  "core/jellyfishPlates/pleurobrachia.js":"1a19b05aefa9",
  "core/jellyfishPlates/rhizostoma.js":"c7e129df4b17",
  "core/mammals/badger.js":"ac05248d9894",
  "core/mammals/elk.js":"f8492064ece5",
  "core/mammals/fox.js":"2da80955eb25",
  "core/mammals/hare.js":"4ce6f2c934db",
  "core/mammals/hedgehog.js":"2446fdf63721",
  "core/mammals/mhare.js":"0815cee1dfbe",
  "core/mammals/otter.js":"c8dbb3da8374",
  "core/mammals/reddeer.js":"e1d991ad4254",
  "core/mammals/reindeer.js":"818043afc6f0",
  "core/mammals/roedeer.js":"967de896f570",
  "core/mammals/seal.js":"ac2e32b40ee3",
  "core/mammals/squirrel.js":"eb259fdf059b",
  "core/leafPlates/alder.js":"8375cc29fe69",
  "core/leafPlates/ash.js":"8092d0150a0d",
  "core/leafPlates/aspen.js":"7c604a62beab",
  "core/leafPlates/beech.js":"2dd6d6185324",
  "core/leafPlates/birch.js":"49be965650f0",
  "core/leafPlates/chestnut.js":"c990ca29a54a",
  "core/leafPlates/downyBirch.js":"abff0db93730",
  "core/leafPlates/elm.js":"8b564e4a7503",
  "core/leafPlates/goatWillow.js":"1845387ee5ad",
  "core/leafPlates/hazel.js":"10e2f65e7385",
  "core/leafPlates/lime.js":"192240ea5c9c",
  "core/leafPlates/maple.js":"24c7045d4640",
  "core/leafPlates/oak.js":"845a127b57c0",
  "core/leafPlates/rowan.js":"da88420ca0ea",
  "core/plantPlates/anemoneNemorosaFD.js":"e53f8eafadc5",
  "core/plantPlates/anemoneNemorosaLindman.js":"fd8e0acb2c55",
  "core/plantPlates/aquilegiaLindman.js":"bb727951a504",
  "core/plantPlates/bellisFuchs.js":"d7e1cd9ff60c",
  "core/plantPlates/callaFD.js":"571b5b69ee64",
  "core/plantPlates/callunaFuchs.js":"28ca9d8a6637",
  "core/plantPlates/calthaLindman.js":"810f694bc1f7",
  "core/plantPlates/convallariaLindman.js":"3e326d929c7d",
  "core/plantPlates/cornusSuecicaFD.js":"0a795d8d56a2",
  "core/plantPlates/cyanusFuchs.js":"f9f8a486d6bc",
  "core/plantPlates/cypripediumLindman.js":"bcd1c236d6bc",
  "core/plantPlates/dioicaFuchs.js":"af5ab44bb675",
  "core/plantPlates/dulcamaraFitch.js":"5935abf4eac8",
  "core/plantPlates/epilobiumFD.js":"ce62d4078b48",
  "core/plantPlates/flowerFemale.js":"97484e98f005",
  "core/plantPlates/flowerMale.js":"03a5968f9b19",
  "core/plantPlates/fragariaFuchs.js":"dff2054956da",
  "core/plantPlates/fruit.js":"89540dc8644d",
  "core/plantPlates/geraniumSylvaticumFD.js":"ec0e5928ae7e",
  "core/plantPlates/hairTip.js":"1f8b578fc0d3",
  "core/plantPlates/hairs.js":"c0535433d272",
  "core/plantPlates/hepaticaLindman.js":"44547d812274",
  "core/plantPlates/irisPseudacorusFD.js":"12027435639c",
  "core/plantPlates/jacobaeaLindman.js":"8747636e497d",
  "core/plantPlates/leucanthemumLindman.js":"5a4f4ffd8548",
  "core/plantPlates/lotusLindman.js":"c2b611676c6a",
  "core/plantPlates/lychnisFD.js":"cc3570bc6b23",
  "core/plantPlates/lythrumLindman.js":"48336e12de09",
  "core/plantPlates/maianthemumFD.js":"ce80c9aaeb59",
  "core/plantPlates/nartheciumLindman.js":"f1b6634749d3",
  "core/plantPlates/nigrumFitch.js":"d4bb0cf0c743",
  "core/plantPlates/nigrumFuchs.js":"d45b37700903",
  "core/plantPlates/osmundaLindman.js":"493db749a546",
  "core/plantPlates/oxalisLindman.js":"87bf5e34e3ac",
  "core/plantPlates/papaverFuchs.js":"230ddb3d62f8",
  "core/plantPlates/parisQuadrifoliaFD.js":"a4bd276cbe2c",
  "core/plantPlates/phegopterisLindman.js":"daa95cd20eb0",
  "core/plantPlates/plantagoLanceolataFuchs.js":"4594c1d938b7",
  "core/plantPlates/plantagoMajorFuchs.js":"ac3756a331f7",
  "core/plantPlates/primulaVerisLindman.js":"5ed7e0d54290",
  "core/plantPlates/raceme.js":"9c18926bd02b",
  "core/plantPlates/ranunculusAcrisLindman.js":"19860ab8d1dc",
  "core/plantPlates/rosaCaninaFD.js":"8494ed8da325",
  "core/plantPlates/rubusChamaemorusFD.js":"ec3dc7a99d5e",
  "core/plantPlates/rubusIdaeusLindman.js":"8d5a2e31c4ef",
  "core/plantPlates/rubusSaxatilisLindman.js":"e531f6757587",
  "core/plantPlates/rutaMurariaLindman.js":"89887b2123de",
  "core/plantPlates/sambucusFuchs.js":"c74600c0aab1",
  "core/plantPlates/scolopendriumLindman.js":"a1b419eb8c9b",
  "core/plantPlates/solidagoLindman.js":"41007928fb52",
  "core/plantPlates/taraxacumFuchs.js":"78a25aeedefe",
  "core/plantPlates/thapsusFuchs.js":"8aaeb84bb91b",
  "core/plantPlates/trifoliumPratenseLindman.js":"2f5e03d69f0b",
  "core/plantPlates/trolliusLindman.js":"9cf1268806fa",
  "core/plantPlates/tussilagoFuchs.js":"f9a75c455868",
  "core/plantPlates/urensFitch.js":"d63cd0398158",
  "core/plantPlates/urensFuchs.js":"c0fa35c74961",
  "core/plantPlates/urensLemaout.js":"6d0b3c57bfc1",
  "core/plantPlates/vacciniumMyrtillusLindman.js":"213d3df20fdb",
  "core/plantPlates/vacciniumUliginosumFD.js":"d008434c292e",
  "core/plantPlates/vacciniumVitisIdaeaFD.js":"b1a6b3ffaf8e",
  "core/plantPlates/verbascumNigrumFuchs.js":"c0e456e4fa75",
  "core/plantPlates/veronicaChamaedrysFD.js":"fab9db7be4dc",
  "core/plantPlates/viburnumLindman.js":"58341a20c070",
  "core/shellPlates/cockle.js":"bc688752bd4e",
  "core/shellPlates/cyprine.js":"f7e9569588c9",
  "core/shellPlates/dogwhelk.js":"fd72954fd61a",
  "core/shellPlates/gaper.js":"6f96200f3c57",
  "core/shellPlates/gardensnail.js":"831e734b88e2",
  "core/shellPlates/limpet.js":"d1ec5cfcb0d5",
  "core/shellPlates/mussel.js":"29a747b59530",
  "core/shellPlates/ormer.js":"0bbaa91259e7",
  "core/shellPlates/oyster.js":"4c40bd4cfb4e",
  "core/shellPlates/pearlmussel.js":"139e03e06387",
  "core/shellPlates/pelican.js":"bd8cc0b9623b",
  "core/shellPlates/periwinkle.js":"cd60fcb97139",
  "core/shellPlates/pondsnail.js":"b53d72ecfba3",
  "core/shellPlates/queen.js":"276705081e8f",
  "core/shellPlates/ramshorn.js":"bdfc89cdf2b8",
  "core/shellPlates/razor.js":"c57693ebb9d0",
  "core/shellPlates/redwhelk.js":"957e733cd8d3",
  "core/shellPlates/scallop.js":"488a8f750cf4",
  "core/shellPlates/snail.js":"65f12f487880",
  "core/shellPlates/topshell.js":"9fe5f24b74ba",
  "core/shellPlates/tower.js":"f71e46d1b489",
  "core/shellPlates/wentletrap.js":"59d5cfec01ed",
  "core/shellPlates/whelk.js":"93f0972be553",
  "core/plates/anarhichas.js":"378234134790",
  "core/plates/bagre.js":"6ccb1b648bcf",
  "core/plates/caranx.js":"e5d4d58e3480",
  "core/plates/clupea.js":"9f4d5e9a4a47",
  "core/plates/cyclopterus.js":"705e07a8688d",
  "core/plates/esox.js":"c0ecde968973",
  "core/plates/exocoetus.js":"6da08704a6f4",
  "core/plates/gadus.js":"8d0c44ae8f53",
  "core/plates/limosa.js":"8e14aa7e1981",
  "core/plates/lophius.js":"dd6ab6f3e02b",
  "core/plates/megalops.js":"e8dfc12a2af1",
  "core/plates/mugil.js":"004fb49a953d",
  "core/plates/rayComber.js":"f9b0afc09b22",
  "core/plates/rayCook.js":"712cd003147c",
  "core/plates/rayForkbeard.js":"fd0179c33f3b",
  "core/plates/rayGoldsinny.js":"ee5f5bbf32d3",
  "core/plates/rayGurnard.js":"d454997c8042",
  "core/plates/rayKitt.js":"4331d33d0e26",
  "core/plates/rayPoorCod.js":"a2b0a38af1ee",
  "core/plates/rayRockling.js":"1928aa8e6047",
  "core/plates/raySandeel.js":"6d390a0b6ddf",
  "core/plates/rayShanny.js":"99bf93964714",
  "core/plates/rayTadpoleFish.js":"c243c7be5bac",
  "core/plates/rayWhiff.js":"c5605389c553",
  "core/plates/sphyraena.js":"49ac27e3c604",
  "core/plates/trigla.js":"3871542ae067",
  "core/seaPlates/antedonYoung.js":"adf7884e077a",
  "core/seaPlates/asterias.js":"46fd338d2e9f",
  "core/seaPlates/astropecten.js":"c363bb7f160e",
  "core/seaPlates/bryopsis.js":"7ccd138955c2",
  "core/seaPlates/cancer.js":"032c0806f157",
  "core/seaPlates/cladophora.js":"551abae7e6aa",
  "core/seaPlates/corallina.js":"159ff1962aff",
  "core/seaPlates/corystes.js":"b302e1381554",
  "core/seaPlates/crossaster.js":"52bd929407d5",
  "core/seaPlates/deltalsia.js":"dc9eb63c8e0a",
  "core/seaPlates/echinus.js":"ca1610d904ab",
  "core/seaPlates/galathea.js":"6c5178e21f85",
  "core/seaPlates/gorgonocephalus.js":"8f513da7fb22",
  "core/seaPlates/griffithsia.js":"1a03d615dae8",
  "core/seaPlates/hyas.js":"0b80e5b67846",
  "core/seaPlates/laminaria.js":"6dff2fb67282",
  "core/seaPlates/liocarcinus.js":"20e1520c2d20",
  "core/seaPlates/luidia.js":"70a77f87e0f5",
  "core/seaPlates/macropodia.js":"b3a1830f6470",
  "core/seaPlates/nephrops.js":"45cb04bd167a",
  "core/seaPlates/ophiothrix.js":"681076a72d07",
  "core/seaPlates/pagurus.js":"b0abf024bb12",
  "core/seaPlates/pandalus.js":"b216e68f08e0",
  "core/seaPlates/serpula.js":"e96908055a6c",
  "core/seaPlates/thyone.js":"20144e1e2507",
  "core/seaPlates/virgularia.js":"c5e7af8d27ac",
  "core/skeletonPlates/adder.js":"3d34008c3ca7",
  "core/skeletonPlates/archaeopteryx.js":"217415828840",
  "core/skeletonPlates/barbel.js":"fd460779566b",
  "core/skeletonPlates/brontosaurus.js":"5da7e495ce50",
  "core/skeletonPlates/capercaillie.js":"ceb355719b2e",
  "core/skeletonPlates/cat.js":"8446e433b2bf",
  "core/skeletonPlates/cobra.js":"b5782ee442c4",
  "core/skeletonPlates/compsognathus.js":"074894b78602",
  "core/skeletonPlates/draco.js":"196bd32c99f0",
  "core/skeletonPlates/frog.js":"9bc16a517096",
  "core/skeletonPlates/haddock.js":"5c4c5ba86419",
  "core/skeletonPlates/hypsilophodon.js":"d268c080babb",
  "core/skeletonPlates/ichthyosaur.js":"00c2aabd7c55",
  "core/skeletonPlates/iguanodon.js":"e953b76cc34d",
  "core/skeletonPlates/lynx.js":"50f78ebeee1c",
  "core/skeletonPlates/moonfish.js":"91a3310a9098",
  "core/skeletonPlates/pigeon.js":"d57479051a71",
  "core/skeletonPlates/scelidosaurus.js":"7da7f76c748d",
  "core/skeletonPlates/stegosaurus.js":"2b3de59cf138",
  "core/skeletonPlates/trex.js":"d2c29799c8c8",
  "core/skeletonPlates/triceratops.js":"b7dc8df799a8"};
const tracedName = (url) => {
  const f = new URL(url).href.slice(self.registration.scope.length).split('?')[0];
  return new URL(url).href.startsWith(self.registration.scope) && Object.hasOwn(TRACED, f) ? f : null;
};
const tracedKey = (f) => f + '?v=' + TRACED[f];
/** Henter en datafil fra nettet og lagrer den når innholdet er det denne utgaven venter. */
async function fetchTraced(f) {
  const res = await fetch(tracedKey(f));
  if (res.ok && (await codeOf(res.clone())) === TRACED[f]) await (await caches.open(TRACED_CACHE)).put(tracedKey(f), res.clone());
  return res;
}
/** Lagrer alle datafilene for bruk uten nett, noen få om gangen, så resten av siden ikke må vente på dem. */
async function storeTraced() {
  const c = await caches.open(TRACED_CACHE);
  const missing = [];
  for (const f of Object.keys(TRACED)) if (!(await c.match(tracedKey(f)))) missing.push(f);
  const next = async () => {
    for (let f = missing.shift(); f; f = missing.shift()) await fetchTraced(f).catch(() => {}); // hentes ellers når den trengs
  };
  await Promise.all([next(), next(), next()]);
}
/** Sletter datafiler som er tatt ut eller endret. */
async function tidyTraced() {
  const c = await caches.open(TRACED_CACHE);
  const keep = new Set(Object.keys(TRACED).map((f) => new URL(tracedKey(f), self.registration.scope).href));
  for (const req of await c.keys()) if (!keep.has(req.url)) await c.delete(req);
}
const mapName = (url) => /\/assets\/maps\/([^/]+)$/.exec(new URL(url).pathname)?.[1];
async function codeOf(res) {
  const sum = await crypto.subtle.digest('SHA-256', await res.arrayBuffer());
  return [...new Uint8Array(sum)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 12);
}

// Rydder i lagrede data etter en oppdatering: kartfiler som er endret siden sist, slettes, og de andre beholdes
async function tidyData() {
  const c = await caches.open(RUNTIME);
  for (const req of await c.keys()) {
    const name = mapName(req.url);
    if (!name) {
      if (new URL(req.url).pathname.includes('/offline/')) await c.delete(req);
      continue;
    }
    const url = new URL('assets/maps/' + name + '?v=' + MAPS[name], self.registration.scope).href;
    if (req.url === url) continue;
    const res = await c.match(req);
    if (MAPS[name] && res && !(await c.match(url)) && (await codeOf(res.clone())) === MAPS[name]) await c.put(url, res);
    await c.delete(req);
  }
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const c = await caches.open(CACHE);
      // Hver fil hentes med ?v=versjon og cache: 'reload', så verken nettleseren eller GitHub Pages sitt
      // mellomlager kan gi en eldre fil. Da er alle filene garantert fra samme utgave.
      await Promise.all(
        FILES.map(async (f) => {
          const res = await fetch(new Request(f + (f.includes('?') ? '&' : '?') + 'v=' + VERSION, { cache: 'reload' }));
          if (!res.ok) throw new Error(f + ': ' + res.status);
          await c.put(f, res);
        })
      );
      // Mangler en PDF, installeres appen likevel. Den hentes da fra nettet når den trengs
      const g = await caches.open(GUIDE);
      await Promise.all(
        GUIDES.map(async (f) => {
          try {
            if (await g.match(f)) return;
            const res = await fetch(new Request(f + '?v=490a292d5f41', { cache: 'reload' }));
            if (res.ok) await g.put(f, res);
          } catch {
            /* hentes neste gang */
          }
        })
      );
      await storeTraced();
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith('urtica-opendrawing-') && k !== CACHE && k !== RUNTIME && k !== GUIDE && k !== TRACED_CACHE) await caches.delete(k);
      await tidyData().catch(() => {});
      await tidyTraced().catch(() => {});
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'version') e.source?.postMessage({ type: 'version', version: VERSION });
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same) return;
  // version.json brukes til å se etter nye utgaver og skal alltid hentes fra nettet
  if (same && url.pathname.endsWith('/version.json')) return;
  e.respondWith(
    (async () => {
      // Programfilene fra denne utgavens lager først, så eventuelle data hentet underveis
      const opts = { ignoreSearch: same && (req.mode === 'navigate' || url.searchParams.has('v')) };
      const data = await caches.open(RUNTIME);
      const map = mapName(req.url);
      const hit = (await (await caches.open(CACHE)).match(req, opts)) || (await (await caches.open(GUIDE)).match(req)) || (map && (await data.match(req)));
      if (hit) return hit;
      const strokes = tracedName(req.url);
      if (strokes) return (await (await caches.open(TRACED_CACHE)).match(tracedKey(strokes))) || fetchTraced(strokes);
      try {
        const res = await fetch(req);
        // Kartdata og andre filer som hentes ved bruk, lagres også, så de virker uten nett neste gang.
        // En kartfil lagres bare når innholdet er det adressen sier. Offline-filene er store og lagres ikke
        if (!res.ok || res.status !== 200) return res;
        if (map) {
          const v = url.searchParams.get('v');
          if (v && v === MAPS[map] && (await codeOf(res.clone())) === v) await data.put(req, res.clone());
        } else if (url.pathname.includes('/assets/guide/')) (await caches.open(GUIDE)).put(req, res.clone());
        else if (!url.pathname.includes('/offline/')) data.put(req, res.clone());
        return res;
      } catch (err) {
        // Uten nett: det som ble lagret sist
        const old = await data.match(req);
        if (old) return old;
        if (req.mode === 'navigate') return (await caches.match('./')) || Response.error();
        throw err;
      }
    })()
  );
});
