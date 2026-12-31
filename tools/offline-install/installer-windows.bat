@echo off
rem UrticaOpenDrawing: kopierer programmet til din egen brukermappe og lager et ikon
rem pa skrivebordet og i Start-menyen. Krever ikke administrator.
set "DIR=UrticaOpenDrawing"
set "PAGE=UrticaOpenDrawing.html"
rem Programmet het for "UrticaOpenDrawing". Noen nettlesere knytter lagrede oppsett til stedet filen ligger,
rem sa en eldre installasjon oppdateres der den er. Ikonene far det nye navnet.
if exist "%LOCALAPPDATA%\UrticaOpenDrawing\UrticaOpenDrawing.html" set "DIR=UrticaOpenDrawing"
if exist "%LOCALAPPDATA%\UrticaOpenDrawing\UrticaOpenDrawing.html" set "PAGE=UrticaOpenDrawing.html"
set "DEST=%LOCALAPPDATA%\%DIR%"
if not exist "%DEST%" mkdir "%DEST%"
copy /Y "%~dp0UrticaOpenDrawing.html" "%DEST%\%PAGE%" >nul
copy /Y "%~dp0UrticaOpenDrawing.ico" "%DEST%\" >nul
powershell -NoProfile -Command "$w=New-Object -ComObject WScript.Shell; $t=Join-Path $env:DEST $env:PAGE; $i=Join-Path $env:DEST 'UrticaOpenDrawing.ico'; foreach($f in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){ $o=Join-Path $f 'UrticaOpenDrawing.lnk'; if(Test-Path $o){ Remove-Item $o }; $s=$w.CreateShortcut((Join-Path $f 'UrticaOpenDrawing.lnk')); $s.TargetPath=$t; $s.IconLocation=$i; $s.Description='UrticaOpenDrawing (uten nett)'; $s.Save() }"
echo.
echo Ferdig: UrticaOpenDrawing ligger pa skrivebordet og i Start-menyen.
echo Faerdig: UrticaOpenDrawing ligger pa skrivebordet og i Start-menuen.
echo Done: UrticaOpenDrawing is on the desktop and in the Start menu.
pause
