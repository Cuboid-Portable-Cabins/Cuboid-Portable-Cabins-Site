# Cuboid Portable Cabins - Production Build Script (PowerShell)
param (
    [switch]$Clean,
    [switch]$Zip
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
$env:ASTRO_TELEMETRY_DISABLED = "1"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $ScriptDir

Write-Host "=========================================================" -ForegroundColor Cyan
Write-Host "   Cuboid Portable Cabins - Production Build Script" -ForegroundColor Cyan
Write-Host "=========================================================" -ForegroundColor Cyan

# 1. Check Node
try {
    $nodeVer = & node -v
    Write-Host "[OK] Node.js version: $nodeVer" -ForegroundColor Green
} catch {
    Write-Error "Node.js is not found in PATH! Please install Node.js (v18+)."
    exit 1
}

# 2. Check node_modules
if (-not (Test-Path "$ScriptDir\node_modules")) {
    Write-Host "[INFO] node_modules not found. Installing dependencies..." -ForegroundColor Yellow
    & npm.cmd install
    if ($LASTEXITCODE -ne 0) {
        Write-Error "npm install failed."
        exit $LASTEXITCODE
    }
}

# 3. Clean if requested
if ($Clean -and (Test-Path "$ScriptDir\dist")) {
    Write-Host "[INFO] Cleaning previous dist directory..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force "$ScriptDir\dist"
}

# 4. Run Build
Write-Host "[INFO] Building Astro static site (npm.cmd run build)..." -ForegroundColor Cyan
& npm.cmd run build

if ($LASTEXITCODE -ne 0) {
    Write-Error "Build failed with exit code $LASTEXITCODE."
    exit $LASTEXITCODE
}

# 5. Verify Build
$distIndex = Join-Path $ScriptDir "dist\index.html"
if (Test-Path $distIndex) {
    $pageCount = (Get-ChildItem -Path "$ScriptDir\dist" -Recurse -Filter "index.html").Count
    Write-Host ""
    Write-Host "=========================================================" -ForegroundColor Green
    Write-Host "   Build Successful!" -ForegroundColor Green
    Write-Host "   Pages generated: $pageCount HTML pages" -ForegroundColor Green
    Write-Host "   Output location: $ScriptDir\dist" -ForegroundColor Green
    Write-Host "=========================================================" -ForegroundColor Green
} else {
    Write-Error "Build output dist\index.html not found!"
    exit 1
}

# 6. Optional Zip Archive (POSIX forward slashes '/' for Netlify / Linux compatibility)
if ($Zip) {
    $zipPath = Join-Path $ScriptDir "cuboid-website-dist.zip"
    Write-Host "[INFO] Packaging dist into $zipPath (with POSIX forward slashes for Netlify/Linux)..." -ForegroundColor Cyan
    if (Test-Path $zipPath) { Remove-Item -Force $zipPath }
    
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem

    $zipArchive = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
    $distPath = (Get-Item "$ScriptDir\dist").FullName
    $baseLen = $distPath.Length + 1

    Get-ChildItem -Path "$ScriptDir\dist" -Recurse | Where-Object { -not $_.PSIsContainer } | ForEach-Object {
        $relPath = $_.FullName.Substring($baseLen).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zipArchive, $_.FullName, $relPath, [System.IO.Compression.CompressionLevel]::Optimal)
    }
    $zipArchive.Dispose()
    Write-Host "[OK] Zip archive created: $zipPath" -ForegroundColor Green
}
