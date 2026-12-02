@echo off
setlocal enabledelayedexpansion

echo =========================================================
echo    Cuboid Portable Cabins - Production Build Utility
echo =========================================================
echo.

cd /d "%~dp0"

echo [1/3] Checking Node.js environment...
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not found in PATH!
    echo Please install Node.js 18, 20, or 22 from https://nodejs.org
    exit /b 1
)

where npm.cmd >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm.cmd is not found in PATH!
    exit /b 1
)

echo [OK] Node.js detected:
node -v

echo.
echo [2/3] Checking dependencies...
if not exist "node_modules\" (
    echo node_modules not found. Running npm.cmd install...
    call npm.cmd install
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] npm install failed.
        exit /b %ERRORLEVEL%
    )
) else (
    echo [OK] node_modules exists.
)

echo.
echo [3/3] Executing Astro production build (astro build)...
call npm.cmd run build

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Build failed! See error output above.
    exit /b %ERRORLEVEL%
)

echo.
echo =========================================================
echo    Build Completed Successfully!
echo    Output Directory: %~dp0dist
echo =========================================================
if exist "dist\index.html" (
    echo [VERIFIED] dist\index.html created successfully.
)
echo.

endlocal
exit /b 0
