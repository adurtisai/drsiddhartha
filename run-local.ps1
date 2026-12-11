param([ValidateSet('dev','start','build','test:e2e','lint','typecheck')][string]$Task = 'dev')
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$portableNode = Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot '.tools') -Directory -Filter 'node-*-win-x64' -ErrorAction SilentlyContinue | Select-Object -First 1
if ($portableNode) { $env:PATH = $portableNode.FullName + ';' + $env:PATH }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Install Node.js 24 LTS, then run npm ci and npm run dev.' }
if (Test-Path -LiteralPath (Join-Path $PSScriptRoot '.tools/browsers')) { $env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $PSScriptRoot '.tools/browsers' }
& npm.cmd run $Task
exit $LASTEXITCODE
