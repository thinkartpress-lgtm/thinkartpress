@echo off
cd /d "%~dp0"
if not exist node_modules\next (
 call npm ci
 if errorlevel 1 goto failed
)
call npm run dev -- -H 127.0.0.1
:failed
pause
