#!/bin/sh
# UrticaOpenDrawing: lager et lite program i «Programmer» i hjemmemappen, med ikon, og en snarvei på skrivebordet.
# Første gang: høyreklikk denne filen og velg «Åpne» (macOS spør fordi filen er lastet ned).
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"
APP="$HOME/Applications/UrticaOpenDrawing.app"
rm -rf "$APP"
# Programmet het før «UrticaOpenDrawing». Den gamle utgaven laget av denne filen ryddes bort
rm -rf "$HOME/Applications/UrticaOpenDrawing.app"
[ -L "$HOME/Desktop/UrticaOpenDrawing" ] && rm -f "$HOME/Desktop/UrticaOpenDrawing"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
cp "$SRC/UrticaOpenDrawing.html" "$SRC/UrticaOpenDrawing.icns" "$APP/Contents/Resources/"
cat > "$APP/Contents/MacOS/UrticaOpenDrawing" <<'LAUNCH'
#!/bin/sh
open "$(dirname "$0")/../Resources/UrticaOpenDrawing.html"
LAUNCH
chmod +x "$APP/Contents/MacOS/UrticaOpenDrawing"
cat > "$APP/Contents/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>UrticaOpenDrawing</string>
  <key>CFBundleDisplayName</key><string>UrticaOpenDrawing</string>
  <key>CFBundleIdentifier</key><string>design.urtica.openplot</string>
  <key>CFBundleExecutable</key><string>UrticaOpenDrawing</string>
  <key>CFBundleIconFile</key><string>UrticaOpenDrawing</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleVersion</key><string>1</string>
</dict>
</plist>
PLIST
touch "$APP"
ln -sfn "$APP" "$HOME/Desktop/UrticaOpenDrawing"
echo "Ferdig: UrticaOpenDrawing ligger i Programmer (i hjemmemappen) og på skrivebordet."
echo "Færdig: UrticaOpenDrawing ligger i Programmer (i hjemmemappen) og på skrivebordet."
echo "Done: UrticaOpenDrawing is in Applications (in your home folder) and on the desktop."
