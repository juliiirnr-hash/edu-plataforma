# Niñera del dev server: si el puerto no responde, levanta `npm run dev`.
# Uso: ./scripts/dev-server.ps1 [-Port 5174]
param([int]$Port = 5174)

$frontend = Join-Path (Join-Path $PSScriptRoot '..') 'edu-platform\frontend'

function Test-Port {
  try {
    $r = Invoke-WebRequest -Uri "http://localhost:$Port/" -UseBasicParsing -TimeoutSec 5
    return $r.StatusCode -eq 200
  } catch {
    return $false
  }
}

if (Test-Port) {
  Write-Host "[OK] dev server responde en puerto $Port"
  exit 0
}

Write-Host '[!] servidor caido, levantando...'
Start-Process -FilePath 'npm' -ArgumentList 'run', 'dev', '--', '--port', $Port, '--strictPort' `
  -WorkingDirectory $frontend -WindowStyle Minimized
Start-Sleep -Seconds 8

if (Test-Port) { Write-Host "[OK] dev server arriba en puerto $Port" }
else { Write-Host '[FAIL] no responde, revisar manualmente'; exit 1 }
