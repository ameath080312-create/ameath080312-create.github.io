@echo off
cd /d "%~dp0"
echo ==========================================
echo   Local preview:  http://127.0.0.1:4100
echo   Edits auto-reload; press Ctrl+C to stop
echo ==========================================
node node_modules\hexo\bin\hexo server -p 4100
pause
