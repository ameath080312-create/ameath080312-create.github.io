@echo off
cd /d "%~dp0"
node node_modules\hexo\bin\hexo clean
node node_modules\hexo\bin\hexo generate
echo.
echo Build finished: %~dp0public
pause
