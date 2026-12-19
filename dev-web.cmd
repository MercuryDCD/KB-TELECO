@echo off
setlocal
cd /d "%~dp0web"

if not exist "node_modules" (
  echo Installing dependencies in web\...
  call npm install
  if errorlevel 1 exit /b 1
)

echo Starting Knowledge Base local dev server at http://localhost:5173/ ...
call npm run dev:open -- --port 5173
