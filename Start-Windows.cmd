@echo off
setlocal
cd /d "%~dp0"
node -e "if(process.arch!=='x64'||Number(process.versions.node.split('.')[0])<22)process.exit(1)"
if errorlevel 1 (
  echo Install Node.js 24 x64 for this launcher.
  goto fail
)
if exist "node_modules\next\package.json" (
  node scripts\check-native.cjs
  if not errorlevel 1 goto startdev
)
echo Installing locked dependencies with a fresh npm cache...
set "fresh=%TEMP%\ghaffari-npm-%RANDOM%-%RANDOM%"
if exist package-lock.json (
  call npm ci --include=optional --include=dev --cache "%fresh%" --prefer-online --no-fund --no-audit
) else (
  call npm install --include=optional --include=dev --cache "%fresh%" --prefer-online --no-fund --no-audit
)
if errorlevel 1 goto fail
node scripts\check-native.cjs
if errorlevel 1 goto fail
:startdev
call npm run dev -- --turbopack
if errorlevel 1 goto fail
exit /b 0
:fail
pause
exit /b 1
