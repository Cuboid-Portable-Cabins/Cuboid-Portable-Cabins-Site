# Cuboid Portable Cabins - Root Build Runner (PowerShell)
param (
    [switch]$Clean,
    [switch]$Zip
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$WebsiteDir = Join-Path $ScriptDir "cuboid-website"

if (-not (Test-Path $WebsiteDir)) {
    Write-Error "Website directory '$WebsiteDir' not found!"
    exit 1
}

$buildScript = Join-Path $WebsiteDir "build.ps1"
& $buildScript -Clean:$Clean -Zip:$Zip

