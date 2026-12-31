# User guide

UrticaOpenDrawing has drawings from old books and plates, turned into lines a pen plotter can draw. Every drawing is traced line by line from the original. You choose a subject, decide how many of the lines to include, and download a file in the right size. Everything happens in your browser.

If you are new, read chapter 1 and make your first drawing. The rest can be read when you need it. Names of buttons and settings are in **bold** and are the same as in the program.

## Make your first drawing {#start}

1. Open [urticadesign.github.io/UrticaOpenDrawing](https://urticadesign.github.io/UrticaOpenDrawing/).
2. Choose your language in the 🌐 menu at the top.
3. Press the green button [[Velg hva du vil tegne]]. Choose an area, for example [[Dyr]], then [[Fugler]], and tap the picture of the bird you want.
4. Press [[🖼 Vis bildet]] below the drawing to see the original behind the lines. Press again to hide it.
5. Drag the slider [[Mørke partier (som originalen ← → lysere)]] under [[Juster tegningen]] and watch the densest areas become lighter.
6. Press [[▶ Simuler]] below the drawing to see how the plotter will draw it.
7. Press [[Eksporter SVG]]. The file is saved with your downloads.
8. Open the file in Inkscape and plot it. The steps are in [Plot with iDraw and Inkscape](#plott).

> A4 paper and a thin pen, about 0.3 mm, are a good place to start. With a ballpoint pen, drag [[Mørke partier (som originalen ← → lysere)]] a little to the right.

### How the screen is laid out {#skjermen}

{{shot:overview}}

| No. | Part | What you do there |
|---|---|---|
| 1 | Start here | Press [[Velg hva du vil tegne]] to choose what to draw. 🔍 goes straight to the search, and ☆ makes the drawing a favourite. |
| 2 | Settings | Everything that can be adjusted. Press a heading to open a section. |
| 3 | The sheet | Shows the drawing as it will be on paper. The dashed line is the margin. |
| 4 | Tools on the sheet | Zoom, simulation, comparison and eraser. The buttons change with the drawing you have chosen. |
| 5 | Plot figures | Number of lines and pen lifts, metres drawn and estimated plot time. |
| 6 | Download | SVG, PDF and PNG. [[Mer ▾]] shows all the formats. |

Pinch with two fingers or use the mouse wheel to zoom. The + and − keys zoom towards the mouse pointer. When the view is the way you want it, press [[🔓 Lås zoom]]. The zoom then cannot change by accident, but you can still move the sheet. Press the button again to unlock. [[Hele arket]] shows the whole sheet again. Drag the divider between the panel and the sheet to change the width of the panel, and double-click it to get the normal width back. On a phone the drawing is at the top, and the ⇕ button changes its height. All the settings are below each other, as on a computer. The five tabs below the drawing are shortcuts: [[Velg]], [[Juster]], [[Papir]], [[Form]] and [[Mer]] each jump to their own part, and the highlighted tab shows where you are. The tools on the sheet are behind [[🛠 Verktøy]], and [[Lag]] shows the layers when the drawing has several. All the file formats are under [[⬇ Last ned]]. Figures about the plot, saved setups and help are under [[Mer]]. Change the language with 🌐 below the drawing. On a tablet the same tabs are in the panel beside the drawing.

You can change the language at any time with 🌐, also inside the windows and in the menu where you choose a drawing. The drawing, the settings and your place are kept. What you have written yourself is not translated.

### Simple or all settings {#niva}

At the top of the panel you choose [[🌱 Enkel]] or [[🛠 Alle innstillinger]]. Simple shows the most important settings for each drawing, and [[Plassering på arket]] with rotation, size and position. The drawing is the same, and nothing is lost when you switch.

At the bottom of each section you see how many settings are hidden. Click there to show them without switching view. If you cannot find a setting mentioned in this guide, click there, search for it or switch to [[🛠 Alle innstillinger]]. The dice can also change hidden settings, but never the ones you have locked or changed yourself.

The explanations are closed from the start. Press the “?” next to the name of a setting to read its explanation, and press again to close it. The ❔ button at the top opens or closes them all at once. If you are looking for something specific, type it in the [[Søk i innstillingene]] field. The search also finds settings that are hidden.

The [[Om tegningen]] box tells where the drawing comes from and who made it, and links to the original.

## Choose and adjust a drawing {#velg}

### Find a drawing {#finn}

Press [[Velg hva du vil tegne]] and go from area to group to subject. The row at the top shows where you are. You can also press 🔍 and search for a species, for example «eagle owl». The current Latin name is shown in parentheses after the species name, and both names work in the search.

| You want | Choose |
|---|---|
| A bird | [[gen:birds]] |
| Fox, deer, squirrel and other mammals | [[gen:mammals]] |
| Frogs, newts, lizards, snakes and turtles | [[gen:reptiles]] |
| A nettle, whole or in parts | [[gen:nettles]] |
| Wild plants and flowers | [[gen:wildPlants]] |
| Tree leaves and ferns | [[gen:leafVeins]], [[gen:ferns]] |
| Fish from old plates | [[gen:oldPlates]] |
| Sea stars, crabs and seaweed | [[gen:seaLife]] |
| Shells, snails and jellyfish | [[gen:shells]], [[gen:jellyfish]] |
| Dinosaurs and other skeletons | [[gen:skeletons]] |
| Whole insects and spiders | [[gen:insects]] |
| Butterfly wings and spider webs | [[gen:wings]], [[gen:spiderWeb]] |
| Rock carvings and old wood carving | [[gen:rockArt]], [[gen:woodCarving]] |

### Follow the original, or make the drawing simpler {#original}

On the far left the drawing follows the original. Drag the sliders to the right for fewer lines, a shorter plot and less ink.

| Setting | What happens towards the right |
|---|---|
| [[Sammenheng (som originalen ← → mest sammenhengende)]] | Small gaps are closed and loose ends are joined, so the pen lifts less often. Drag to 20 or lower to get the lines as they are in the original. |
| [[Detaljer (alle strekene ← → bare de store linjene)]] | The smallest lines are removed first, until only the large ones are left. |
| [[Mørke partier (som originalen ← → lysere)]] | Lines are thinned out where they are closest together. Use it when the pen is broad or the drawing is small. |

- [[Ferdig valg]] sets all three at once.
- In [[gen:birds]], [[gen:mammals]] and [[gen:reptiles]], [[Omgivelsene i bildet]] decides whether plants, ground and water are included. Without them the plot is much faster.
- [[gen:nettles]] and [[gen:wildPlants]] have [[Detaljnivå]] and [[Hull mellom streker]] instead. There you choose whether small breaks from the printing are kept, closed or made fully continuous.
- [[gen:shells]] also has [[Luft mellom strekene (mm, alle strekene ← → færre)]]. Drag it to the right when the shell is small.

Many drawings are divided into layers, for example the bird, the surroundings and the black areas. Each layer can have its own pen and colour. See [Use several colours](#farger).

### Adjust with the sliders {#glidebrytere}

- The sliders have fine, detailed and low numbers on the left, and coarse, simple and high numbers on the right. Where the number is a count, such as lines or points, there are few on the left and many on the right.
- Press the number to type a value. It can also be outside the range of the slider.
- ☆ next to a setting collects it under [[★ Favoritter]].
- [[↶ Angre]] goes one step back, ↷ goes forward again. Undo covers everything you do to the drawing.
- [[⟲ Nullstill]] at the top sets the settings back to the start with one press. The drawing you have chosen, the paper and the pen are kept.
- [[⤢ Pass inn i margene]] below the drawing makes it as large as it can be without anything being cut off at the margin.
- The [[🎲 Tilfeldig design]] button chooses a new subject or new settings. The lines are always traced from the original, so [[Seed]] does not change the drawing itself.

### Compare two variants {#sammenlign}

Press [[⇄ Sammenlign]] to keep the drawing as variant A. Change something and press again to see A and the new one side by side. Then choose which one to use.

### Place several drawings on top of each other {#lagstabel}

1. Make the first drawing.
2. Press [[+ Legg til lag oppå]] and choose a new drawing.
3. Press a layer in the list to edit it. The tick box turns the layer on and off.
4. Under [[Plassering på arket]] each layer can be moved, rotated and made smaller, so several designs can stand side by side.

When one drawing lies on top of another, the layer can be given space around it. Choose for example [[Luft 1.5 mm]] at the layer in the list. The lines in the layers beneath are then cut away close to the strokes, so the text stands out clearly.

Each layer gets its own layer number in the file and can be plotted with its own pen. When **[[Behold forrige tegning som lag når du bytter]]** is ticked, a new drawing is placed on top instead of replacing the old one.

## Paper, pen and colours {#papir}

### Choose paper {#papirvalg}

Under [[Papir & layout]] you choose the format, portrait or landscape, margins and paper type. You can also type your own format in millimetres. When [[Snu papiret etter tegningen]] is on, wide drawings get a landscape sheet and tall drawings a portrait sheet. If you choose the orientation yourself, the paper stays that way. The paper colour is shown on screen, so you can see how the pen colours work. The program always starts with a white sheet.

### Choose a pen {#pennvalg}

Everything about the pens is gathered under [[Penner og lag]]. First choose what is in the plotter under [[Penntype]]. The choice sets suitable values and gives advice. Then type the width in [[Pennetykkelse (mm)]], from 0.001 to 100 mm with up to three decimals. It is a good idea to measure a test line.

The [[⇢ Luft]] button by the drawing shows where the pen moves without drawing. It is the same switch as [[Vis luftbevegelser (pen-up)]] in [[Penner og lag]], so you only need to turn it on or off in one place.

If you know how far the pen lasts, type it in [[Så langt rekker en ny penn (meter strek, 0 = ikke oppgitt)|short]]. You then see how much of each pen the drawing uses.

[[Profil for penn og papir]] remembers paper and pen together. Choose a ready-made profile or save your own. When the check is turned on, the program tells you if the lines are too close together for the pen or the paper.

The [[Kontroll]] button above the drawing tells you if something should be fixed before plotting. A red sign means that something can damage the paper or the plotter. Everything else is just good to know, and the drawing can be plotted as it is. Each point tells you what happens on paper if you do nothing, and has a button that fixes it. [[Vis på tegningen]] shows where with red rings, and the same buttons are below the drawing:

- **Short strokes:** [[Fjern de korte strekene]] removes what would only become dots.
- **Strokes too close together:** [[Fjern strekene som ligger for tett]] thins out the shading. You can also choose a thinner pen or a larger sheet.
- **Too much ink:** [[Fjern strekene som blir for mye]] spares the paper where many strokes cross.
- **The pen goes back and forth on the spot:** [[Rett ut stedene]].

After each fix you see pictures of before and after, and choose [[Behold]] or [[Angre]]. You can also take the fix back later in the same box. No strokes are removed until you press, and a new design starts without fixes. Under [[Kontroll før nedlasting]] you set the limits for time and pen lifts, and can have the program ask before a file is downloaded.

### Use several colours {#farger}

1. Increase [[Antall lag]] under [[Penner og lag]].
2. Choose a colour for each layer, or choose a ready-made pen set.
3. If the pens have different widths, type the width next to the colour. An empty box means the same width as in [[Pennetykkelse (mm)]].
4. Choose [[Lagfordeling (hvilken penn tegner hva)]] if the colours should be divided in another way, for example every other line or in zones.
5. Turn on [[Registreringsmerker (på hvert lag)]] under [[Ramme & merker]] if the pens must line up exactly.

Press a layer in the overview on the sheet to hide it on screen. The file always includes all the layers.

[[Fargehjelp]] suggests colours that go together, takes colours from an image and warns you about colours that will be hard to see on the paper. Light colours should be plotted before dark ones.

### Choose a colour in the colour wheel {#fargesirkel}

Press a colour field to open the colour wheel:

- Drag in the wheel to choose a colour, and use [[Lysstyrke]] to make it lighter or darker.
- If you have a colour code, type it in the [[Fargekode (hex)]] field.
- Press [[Kopier farge]], open another colour field and press [[Lim inn farge]] to use the same colour there.
- [[Ferdig]] keeps the colour, and [[Avbryt]] goes back to the one you had.

[[Hele designet i én farge]] gives all the layers the same colour. The layers are still separate in the SVG file.

## Change and decorate {#endre}

### Make it look hand-drawn {#handtegnet}

[[Håndtegnet uttrykk]] is a module of its own in the panel. It works on everything that is drawn, whatever the subject, and on text and frames.

1. Open [[Velg hånd]] and choose under [[Tegnet med]].
2. Adjust [[Hvor håndtegnet (%)]]. [[Variant av hånden]] gives the same lines in a slightly different way, and [[🎲 Overrask meg]] mixes two hands.
3. Under [[🛠 Alle innstillinger]] everything can be adjusted separately.

| Hand | What the lines look like |
|---|---|
| [[Rolig hånd]] | A little life, and the corners almost meet |
| [[Rask skisse]] | Run past the corners, and many are drawn twice |
| [[Leken og løs]] | Sway, have gaps where the pen lifts, and get a curl here and there |
| [[Arkitektskisse]] | Straight, cross at the corners, with thin construction lines in their own layer |
| [[Rask gest]] | Round corners, fewer details and a hook where the pen lifts |
| [[Barnetegning]] | Big wobbles and shapes that do not quite close |
| [[Skjelvende hånd]] | Tight, fine tremor and short strokes |
| [[Fjærpenn og blekk]] | Widest in the middle of the stroke |

The other parts of the module are [[Hånden: strekens liv]], [[Hånden: hjørner og ender]], [[Hånden: luft og gjentakelser]] and [[Hånden: krøller og påfunn]]. [[Hva som tegnes for hånd]] can be everything, only the lines, or only fill and shading. With [[Hvor det er løsest]] the drawing can go from precise to loose across the sheet.

When several drawings lie on top of each other, each can have its own hand. Choose it in the list of layers.

> Quick sketch and quill use more ink and take longer, because many lines are drawn twice. Use [[Rolig hånd]] or [[Av]] when the lines will be cut or must fit together exactly.

### Move nodes {#noder}

If the lines do not meet as they should, press [[✥ Flytt noder]] below the drawing and zoom in.

- **By hand:** Drag a node to where it should be. It snaps to nearby nodes and lines when [[🧲 Fest]] is on. With [[🔗 Flytt sammen]], all lines that meet there come along. Tap a node or line to use [[＋ Ny node]], [[✕ Slett node]] and [[✂ Del linjen]].
- **Semi-automatic:** [[✨ Finn feil]] puts a ring around ends that stop short, scattered junctions, hooks and stubs. Tap a ring to fix it.
- **Automatic:** [[Rett alle]] fixes all the rings at once. [[Rekkevidde]] sets how close things must be to belong together.

To remove lines, use [[Visk linjer]] or [[Fjern hele linjer]]. The changes follow the subject when you change the paper format, turn the sheet, or move and scale the drawing.

### Remove and change what you see {#endrealt}

Tap something in the drawing to select it. The row below the drawing shows what is selected:

- [[Laget]] is everything drawn with the same pen. Change the colour with the colour box, press [[▨ Endre fyllet]] or [[⚙ Innstillinger]], or press [[🗑 Ta bort]].
- [[Feltet]] is only the surface you tapped. Its fill can be removed, or given another pattern, spacing or angle.
- [[Streken]] is only the line you tapped.

[[☰ Alt på tegningen]] shows everything in one list, including what is hard to hit: frame, signature, marks, paper colour and guide lines. Each item has [[✎ Endre]] and [[🗑 Ta bort]]. What you have removed is at the bottom with [[↺ Hent tilbake]]. [[↶ Angre]] works too.

## Frame, marks, signature and copies {#ramme}

### Make a poster {#plakat}

Press [[🖼 Lag plakat av tegningen]]. The drawing is placed in [[gen:poster]], where you write a heading and text, and choose layout and frame.

### Frame, signature and copies {#rammer}

- **Frame:** Turn on [[Vis ramme]] under [[Ramme & merker]] and choose [[Rammestil]]. The frame can go around the design or along the edge of the sheet.
- **Marks:** The same section has crop marks, fold marks, holes for ring binders, a cut line and a QR code with the settings. Try scanning the QR code before you plot a lot.
- **Signature:** Turn on [[Skriv signatur i margen]] under [[Signatur]]. `{år}`, `{dato}` and `{seed}` are filled in. You can also upload your own signature as SVG.
- **Several copies:** [[Flere kopier på arket]] arranges the drawing in rows and columns, for example for cards. Each copy can be the same or a new variant. The cutting marks are on a layer of their own.
- **Little by little:** the copies in [[Flere kopier på arket]] can become gradually smaller and turn a little more each time. Choose [[Størrelse på den siste kopien (%)]] and [[Den siste kopien er dreid (°)]]. Under [[Oppstilling]] you also find [[Spiral inn mot midten]] and [[Inni hverandre]], where each copy sits in an opening in the one before.
- **Exhibition:** [[Utstilling og vegg]] under [[Papir & layout]] gives a mount, optical centre and several panels on the same sheet.

## Prepare and simulate the plot {#klargjor}

### Make the plot shorter {#optimaliser}

Under [[Plotter-optimalisering]] the most important things are on from the start: duplicate lines are removed, lines that meet are joined, and the order is made as short as possible. Leave this on. If the plot still takes a long time, try this:

- Drag [[Detaljer (alle strekene ← → bare de store linjene)]] or [[Mørke partier (som originalen ← → lysere)]] to the right.
- Leave [[Linjer som henger sammen]] on [[Lange linjer med færrest løft]], so the pen is lifted less often. See [Long lines and several times](#langelinjer).
- Choose the thorough version of [[Sortering]].
- Split a long plot into several files with [[Del opp lange plott: høyst minutter per fil (0 = av)|short]].

[[Plottehastighet (mm/s)]] only affects the estimated time, not the speed of the plotter. Set it to what you use, and the time will be more accurate.

### Long lines and several times {#langelinjer}

The strokes in the design stay as they are, but those that touch are drawn as long lines. To avoid lifts, the pen can go over the strokes several times. All strokes in the design are then drawn the same number of times, so none gets darker than the others.

Choose the number in [[Hvor mange ganger hver strek tegnes]] under [[Penner og lag]]:

| Choice | Result |
|---|---|
| [[Automatisk]] | Twice when it takes no longer, otherwise once |
| [[Én gang]] | Lightest stroke and least ink |
| [[To ganger]] | No lifts inside anything that is connected, and a darker stroke |
| [[Fire ganger]] | Like twice, and darker still. A place to start with [[Evighetsblyant (metallspiss)]] |

With three or five times, the pen has to be lifted where the strokes end, as often as with once. [[Plotter-optimalisering]] shows how many times the strokes are drawn now and how many lifts there are.

> More times means more ink. Choose [[Én gang]] when the paper is thin or the drawing is very dense.

### Draw everything as one long line {#enlinje}

When the design is finished, everything that is connected or touches can be drawn as one long line:

1. Press [[〰 Én linje]] by the drawing. Layers with the same colour are merged, so the line can run across them.
2. Press [[◑ Én farge]] if the design has several colours and everything should be drawn with one pen. Press again to get the colours back.
3. The number by the buttons shows pen lifts now and before. Parts that touch nothing get a line of their own.

In some places the pen has to go back over a stroke it has drawn. [[Plotter-optimalisering]] shows how much is drawn twice. There you also decide what happens to [[Lag med samme farge]].

### See the plot before you start {#simuler}

{{shot:sim}}

Press [[▶ Simuler]]. The dot shows the pen: red when it is drawing and white when it is lifted. What the pen has just drawn glows orange. What remains is toned down, and the nodes are hidden until you press [[⏹ Ferdig]]. The row below the drawing has [[⏸ Pause]], [[⏮ Til start]], the speed and a slider for moving forwards and backwards. Under [[Simulering av plottet]] you choose speed, layer and view:

- **Air movements** show where the pen moves without drawing.
- **Ink on paper** shows roughly what the pen will look like.
- **The order in colours** goes from blue first to red last.
- **Density** shows where the pen passes the same place several times. A lot of red means the paper may get wet or worn. Increase the distance between the lines.

## Download {#lastned}

| Key | Button | Use it for |
|---|---|---|
| 1 | [[Eksporter SVG]] | Plotting from Inkscape. Correct size in millimetres and one layer per pen. |
| 2 | [[PDF med innstillinger]] | Archive. The cover has the name UrticaOpenDrawing, the logo and «PDF» on an orange field, so the file is easy to find among the small pictures in the folder. The drawing is on page 2, followed by all the settings and a settings code. |
| 3 | [[PNG]] | Showing or sharing. |

[[Mer ▾]] has more formats: PDF with only the drawing, one SVG per layer, G-code, HPGL, DXF and several files together in a zip. The settings for these are under [[Eksport til andre formater]].

On iPad and iPhone you find the files in the Files app. If you have installed the program, the share sheet opens, where you can save to Files. Firefox opens PDFs in a new tab after they are saved. This can be changed in the Firefox settings, under applications and PDF.

### Give the design a name {#navn}

Type a name in the [[Designnavn]] field. If you draw a tufted duck and call it «Duck for the hall», the files are named `Duck-for-the-hall_birds_tufted-duck_v01.svg`, `.pdf` and `.png`. When you change the design, the next download gets `v02`. Under [[Versjoner]] you can bring back an earlier version.

The subject is always part of the file name. Paste a file name into [[Søk etter tegning]] to find the drawing again. You can make your own template under [[Filnavn]].

## Plot with iDraw and Inkscape {#plott}

The steps also work for AxiDraw, NextDraw and other plotters that are controlled from Inkscape.

### Before the first plot {#forste}

1. Install Inkscape and the extension that comes with the plotter. Follow the instructions from the manufacturer.
2. Plot [[gen:penTest]] with the pen and paper you are going to use. See [Read the test sheet](#testark).

### Plot a drawing {#plottsteg}

1. Choose the same paper format in UrticaOpenDrawing as the sheet you put in the plotter.
2. Download the SVG and open the file in Inkscape. Check that the document has the right size.
3. Tape the sheet down at all corners. For A3 you should also tape along the edges.
4. Put the pen in the home position, usually at the top left.
5. Set the height. With the pen up it should clear the sheet, and with the pen down it should just touch.
6. Open the iDraw extension. If the drawing has several layers, choose the layers tab and enter layer number 1.
7. Plot. Change the pen, enter the next layer number and plot again without moving the sheet.

### Speed and pressure {#fart}

These are starting values. Try them on the test sheet first.

| Pen | Drawing speed | Note |
|---|---|---|
| Ballpoint pen | 25 to 40 % | Too high a speed gives broken lines |
| Fineliner and gel pen | 30 to 50 % | A pause of 50 to 100 ms after lowering gives a smoother start |
| Brush and dip pen | 10 to 20 % | Lower slowly, and wait 150 to 300 ms for the paint to flow |

On A3, long movements can cause wobble. Lower the acceleration if the lines shake.

### Codes in the layer names {#koder}

The layers have names such as `1 Lag 1`. If you use a pause or speed per layer, the name also gets codes: `!` means a pause before the layer, and `+S` followed by a number means the speed in per cent. The codes are made for the AxiDraw software. It is not confirmed that all versions of the iDraw extension understand them, so try a small sheet with two layers first.

**Choose your plotter:** Under [[Plotter]] you can choose iDraw, AxiDraw or your own size. [[Kontroll]] then tells you when the drawing is larger than the pen can reach. Sizes vary a little between models, so check them against your own machine.

### Read the test sheet {#testark}

- **Line width:** Find the widest patch with no white between the lines. The number below it is the width of the line. Choose that number under [[Les av strekbredden]], and it becomes the pen width in all your designs. If you have several pens, choose the test [[Strekbredde (hvor bred streken er)]] and the number of pens. Each pen then gets its own row.
- **The rulers:** Measure them with an ordinary ruler. If 100 mm is not 100 mm, the drawing has been scaled in Inkscape, or the plotter needs adjusting. The test [[Mål og rette vinkler]] also shows whether the axes are square to each other.
- **The hatching** shows how close the lines can be before the paper is saturated. Use that distance in your designs.
- **The circles** should be round and closed.
- **Backlash:** Lines that come from opposite sides should meet on the centre line.
- **Ink start:** Shows whether the pen gives ink right away on short lines.
- **Alignment:** The crosses from each pen should lie on top of each other.

## Save and share {#lagre}

- **Save on the device:** Type a name under [[Lagrede oppsett]] and press [[Lagre]]. Choose the setup and press [[Bruk]] to load it.
- **Move to another computer:** Press [[Eksporter som fil]], and import the file on the other computer. An SVG from UrticaOpenDrawing can also be imported.
- **Move all setups:** Press [[Eksporter alle]], and import the file on the other device or in a new installation. Setups with the same name as one you already have get a number after the name.
- **Share with others:** Press [[🔗 Del]] at the top. [[Kopier lenken]] gives a link that opens the program with the same settings. On phones and tablets, [[Del lenken …]] opens the device's own share menu. [[Last ned QR-kode]] gives the same as an image.
- **See what is included:** The window shows places, dates and text that whoever gets the link can see. Untick anything you want to leave out. It also tells you when an image or something else you have uploaded is not included.
- **Use a code:** Paste the settings code from a PDF and press [[Bruk koden]].

The setups are only saved in the browser you use. Keep important setups as a file. Images are not included in links and codes.

### Use UrticaOpenPlot together with this {#openplot}

[UrticaOpenPlot](https://urticadesign.github.io/UrticaOpenPlot/) is the sister program. There you find patterns, maps, photo to drawing, text and calendars. Both are free, and the buttons have the same names.

- **The first time:** If you have used UrticaOpenPlot in the same browser, the language, pens, papers and profiles are copied from there. After that each program has its own settings.
- **Move a setup:** A setup or settings code from UrticaOpenPlot can be opened here when it uses one of the drawings found here.

## Install and use offline {#installer}

Press [[📲 Installer]] at the top. It shows the steps for the browser you use. The app gets its own icon and works offline after the first start.

| Device | What to do |
|---|---|
| iPhone and iPad | Open the address in Safari, press the Share button and add it to the Home Screen |
| Android | Press the install button in Chrome |
| Windows, macOS and Linux | Press the install button in Chrome or Edge |
| Mac with Safari | Add to Dock from the File menu (macOS 14 and later) |
| Firefox on Windows | Add the tab to the taskbar from the address bar |
| Firefox on Mac and Linux | Use the zip file below |

**Without installing:** Under [[Installer som app og bruk uten nett]] you can download the whole program as one file and open it with a double-click. The zip file also makes an icon on the desktop. Unpack it and read `LES-MEG.txt`. If you use Linux, save the file in your home folder.

**On macOS 15 and later** the installer may be blocked the first time. Close the message, go to Privacy & Security in System Settings and choose to open the file anyway.

**Offline** you can use the drawings that have been fetched to the device. The program fetches all of them in the background, so leave it open for a while the first time. The offline file includes all the drawings.

**New versions** arrive automatically when you are online. If you are in the middle of something, the program asks first. The version you use is shown at the bottom of the panel. If you downloaded the offline file, you must download it again.

## Privacy and rights {#personvern}

### What is sent out {#data}

The program has no login and no tracking. The settings stay in the browser. One exception: if you write text with [[🎤 Snakk inn]], the sound may be sent to Google, Microsoft or Apple, depending on the browser.

### Before you share a file {#delefil}

The SVG file contains the settings, including place names, dates and text you have written. Turn off [[Lagre innstillingene inne i SVG-filen (kan inneholde steder og tekst du har skrevet)|short]] under [[Filnavn]] before you share the file publicly. Links, QR codes and PDFs with settings contain the same information.

[[Glem alt som er lagret på denne enheten]] deletes everything the program remembers.

### Using the drawings {#rettigheter}

The drawings are traced from old books and plates. Under [[Om tegningen]] you find the source and a link to the original for each subject. If you are going to sell or publish something, check the source of the subject first. Please mention who made the original.

## Troubleshooting {#feil}

| Problem | Try this |
|---|---|
| The sheet is empty | Wait until the drawing has been fetched. Check your connection, and that the layers are not hidden. |
| The plot takes too long | See [Make the plot shorter](#optimaliser). |
| The drawing is too dark or too dense | Drag [[Mørke partier (som originalen ← → lysere)]] to the right, or choose a thinner pen or a larger sheet. |
| The seed changes nothing | This is how it should be. The drawing follows the original. |
| The drawing has the wrong size in Inkscape | Check the paper format in both programs, and that the file was not scaled on import. |
| The colours do not line up | Turn on registration marks, and do not move the sheet between the layers. |
| The ballpoint pen starts without ink | Use [[Prøvestrek i margen før hvert lag]] or [[Startsløyfe for kulepenn (mm, 0 = av)|short]]. |
| The desktop icon shows the browser logo | Follow the advice under [[Installer som app og bruk uten nett]]. |

Found a bug, or missing something? Use [[Tilbakemelding]] in the panel, or write to [urticaopenplot@gmail.com](mailto:urticaopenplot@gmail.com). The settings code is included, so the design can be made again.

## All the drawings {#alle}

Here are all the collections. Each picture shows one subject, and most collections have many more.

{{algorithms}}

## Sources and licence {#kilder}

Thanks to everyone who made the drawings, and to the libraries that scanned them. The program itself has the licence GPL-3.0 (© 2026 Urtica design). The Urtica design logo and the UrticaOpenDrawing icon are not part of the licence.

### Sources for the drawings {#algokilder}

{{credits}}

### Data and code from others {#datakilder}

{{datacredits}}
