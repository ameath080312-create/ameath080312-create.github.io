@echo off
cd /d "%~dp0"
echo ==========================================
echo   1/3  Build the site
echo ==========================================
node node_modules\hexo\bin\hexo clean
node node_modules\hexo\bin\hexo generate

echo.
echo ==========================================
echo   2/3  Commit changes
echo ==========================================
git add -A
git commit -m "update: site content"

echo.
echo ==========================================
echo   3/3  Push to GitHub
echo ==========================================
git push -u origin main
if errorlevel 1 (
  echo.
  echo Push failed with default TLS. Retrying with openssl backend...
  git -c http.sslBackend=openssl push -u origin main
)

echo.
echo ==========================================
echo   If it asked you to sign in, finish that
echo   window. Then the site rebuilds itself at
echo   https://ameath080312-create.github.io
echo   in about one minute.
echo ==========================================
pause
