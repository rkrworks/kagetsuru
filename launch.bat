@echo off
cd /d "%~dp0"
if not exist "dist\bundle.js" (
  call npm install --no-audit --no-fund
  call npm run build
)
start "" http://127.0.0.1:4173
node scripts\server.mjs
