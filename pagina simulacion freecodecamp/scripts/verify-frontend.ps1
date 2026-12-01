# Verifica el frontend: tsc + vitest + vite build.
# Uso: ./scripts/verify-frontend.ps1 [-Fast]
#   -Fast omite vite build (tsc + tests solamente).
param([switch]$Fast)

$ErrorActionPreference = 'Continue'
$frontend = Join-Path (Join-Path $PSScriptRoot '..') 'edu-platform\frontend'
Set-Location $frontend
$failed = $false

Write-Host '--- tsc ---'
npx tsc -b 2>&1 | Select-String 'error TS' | Select-Object -First 20
if ($LASTEXITCODE -ne 0) { $failed = $true; Write-Host '[FAIL] tsc' } else { Write-Host '[OK] tsc' }

Write-Host '--- vitest ---'
npx vitest run 2>&1 | Select-Object -Last 4
if ($LASTEXITCODE -ne 0) { $failed = $true; Write-Host '[FAIL] vitest' } else { Write-Host '[OK] vitest' }

if (-not $Fast) {
  Write-Host '--- vite build ---'
  npx vite build 2>&1 | Select-String 'built in|error' | Select-Object -First 3
  if ($LASTEXITCODE -ne 0) { $failed = $true; Write-Host '[FAIL] build' } else { Write-Host '[OK] build' }
}

if ($failed) { exit 1 }
Write-Host 'ALL GREEN'
