@echo off
setlocal enabledelayedexpansion

echo =========================================================
echo    Cuboid Portable Cabins - Workspace Build Runner
echo =========================================================
echo.

set "WEBSITE_DIR=%~dp0cuboid-website"

if not exist "%WEBSITE_DIR%" (
    echo [ERROR] Website directory "%WEBSITE_DIR%" not found!
    exit /b 1
)

cd /d "%WEBSITE_DIR%"
call "%WEBSITE_DIR%\build.bat"

exit /b %ERRORLEVEL%

