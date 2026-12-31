#!/bin/sh
# UrticaOpenDrawing: legger programmet i hjemmemappen, med ikon i programmenyen og på skrivebordet.
# Kjør:  sh installer-linux.sh   (eller dobbeltklikk og velg «Kjør»)
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"
# Ikke en skjult mappe: Firefox og Chromium fra Snap eller Flatpak får ikke åpne filer i skjulte mapper
DEST="$HOME/UrticaOpenDrawing"
PAGE="UrticaOpenDrawing.html"
# Programmet het før «UrticaOpenDrawing». Firefox knytter lagrede oppsett til stedet filen ligger, så en
# eldre installasjon oppdateres der den er. Ikonene får det nye navnet.
if [ -f "$HOME/UrticaOpenDrawing/UrticaOpenDrawing.html" ]; then
  DEST="$HOME/UrticaOpenDrawing"
  PAGE="UrticaOpenDrawing.html"
fi
APPS="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
mkdir -p "$DEST" "$APPS"
cp "$SRC/UrticaOpenDrawing.html" "$DEST/$PAGE"
cp "$SRC/UrticaOpenDrawing-256.png" "$SRC/UrticaOpenDrawing-512.png" "$DEST/"
rm -f "$APPS/UrticaOpenDrawing.desktop"
LAUNCHER="$APPS/UrticaOpenDrawing.desktop"
cat > "$LAUNCHER" <<DESKTOP
[Desktop Entry]
Type=Application
Version=1.0
Name=UrticaOpenDrawing
Comment=SVG for penplottere, uten nett
Exec=xdg-open "$DEST/$PAGE"
Icon=$DEST/UrticaOpenDrawing-256.png
Terminal=false
Categories=Graphics;
DESKTOP
chmod +x "$LAUNCHER"
DESK="$(xdg-user-dir DESKTOP 2>/dev/null || true)"
[ -n "$DESK" ] || DESK="$HOME/Desktop"
if [ -d "$DESK" ]; then
  rm -f "$DESK/UrticaOpenDrawing.desktop"
  cp "$LAUNCHER" "$DESK/UrticaOpenDrawing.desktop"
  chmod +x "$DESK/UrticaOpenDrawing.desktop"
  # GNOME: merk snarveien som klarert, så den kan startes med dobbeltklikk
  gio set "$DESK/UrticaOpenDrawing.desktop" metadata::trusted true 2>/dev/null || true
fi
update-desktop-database "$APPS" 2>/dev/null || true
echo "Ferdig: UrticaOpenDrawing ligger i «$DEST», i programmenyen og på skrivebordet."
echo "Færdig: UrticaOpenDrawing ligger i «$DEST», i programmenuen og på skrivebordet."
echo "Done: UrticaOpenDrawing is in \"$DEST\", in the applications menu and on the desktop."
echo "GNOME: høyreklikk ikonet og velg «Tillat oppstart» første gang. / højreklik ikonet og vælg «Tillad opstart». / right-click the icon and choose \"Allow Launching\"."
