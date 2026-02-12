@echo off
echo Pulling remote changes...
git pull origin main --allow-unrelated-histories

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
echo Done! Check https://github.com/suragms/Chrome-Extensions
pause
