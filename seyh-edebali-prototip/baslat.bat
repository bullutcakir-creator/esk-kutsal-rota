@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js kurulu degil. Indirilenler klasorundeki node-v26.13.1-x64.msi dosyasini kurup bu dosyayi tekrar calistirin.
  pause
  exit /b
)
echo Site baslatiliyor... Kapatmak icin bu pencereyi kapatin.
start "" http://localhost:3001
npx --yes serve -l 3001 .
pause
