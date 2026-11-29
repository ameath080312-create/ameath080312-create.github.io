@echo off
chcp 65001 >nul
cd /d "%~dp0"
node node_modules\hexo\bin\hexo clean
node node_modules\hexo\bin\hexo generate
echo.
echo 生成完成：%~dp0public
pause
