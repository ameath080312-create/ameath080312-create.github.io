@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   本地预览  http://127.0.0.1:4100
echo   改文章/样式会自动刷新，Ctrl+C 停止
echo ============================================
node node_modules\hexo\bin\hexo server -p 4100
pause
