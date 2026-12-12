param(
  [string]$TargetHost = 'baoanh-it3@192.168.62.26',
  [string]$RemoteDir = '/opt/utech-campus',
  [switch]$SkipBuild
)

$ErrorActionPreference = 'Stop'
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$TempTar = Join-Path $env:TEMP "utech-campus-deploy-$(Get-Date -Format 'yyyyMMdd-HHmmss').tar.gz"

try {
  Push-Location $RepoRoot

  if (-not $SkipBuild) {
    Write-Host '==> [1/4] Building client production bundle (vite build)...' -ForegroundColor Cyan
    Push-Location (Join-Path $RepoRoot 'client')
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Client build failed.' }
    Pop-Location
  }

  Write-Host '==> [2/4] Packing production source & dist archive...' -ForegroundColor Cyan
  tar -czf $TempTar `
    docker-compose.yml `
    Dockerfile.server `
    .env.example `
    deploy `
    server/package.json `
    server/package-lock.json `
    server/tsconfig.json `
    server/src `
    client/dist
  if ($LASTEXITCODE -ne 0) { throw 'Failed to create deploy archive.' }

  Write-Host "==> [3/4] Uploading archive to $TargetHost`:$RemoteDir..." -ForegroundColor Cyan
  scp -o BatchMode=yes $TempTar "${TargetHost}:/tmp/utech-deploy.tar.gz"
  if ($LASTEXITCODE -ne 0) { throw 'SCP upload failed.' }

  Write-Host '==> [4/4] Extracting & restarting Docker stack on Dell T330...' -ForegroundColor Cyan
  $remoteCmd = @"
set -e
mkdir -p '$RemoteDir'
tar -xzf /tmp/utech-deploy.tar.gz -C '$RemoteDir'
rm -f /tmp/utech-deploy.tar.gz
cd '$RemoteDir'
if [ ! -f .env ]; then
  echo 'ERROR: Missing /opt/utech-campus/.env on T330!' >&2
  exit 1
fi
docker compose -f docker-compose.yml -f deploy/docker-compose.t330.yml up -d --build
docker compose -f docker-compose.yml -f deploy/docker-compose.t330.yml ps
"@
  $remoteCmdUnix = $remoteCmd -replace "`r`n", "`n"
  ssh -o BatchMode=yes $TargetHost $remoteCmdUnix
  if ($LASTEXITCODE -ne 0) { throw 'Remote Docker deployment failed.' }

  Write-Host '==> Verifying T330 HTTP gateway...' -ForegroundColor Green
  $health = Invoke-RestMethod -Uri 'http://192.168.62.26:8088/api/health' -TimeoutSec 10
  Write-Host ("Health OK: status={0}, db={1}, redis={2}" -f $health.status, $health.dbMode, $health.redisConnected) -ForegroundColor Green
}
finally {
  Pop-Location -ErrorAction SilentlyContinue
  if (Test-Path $TempTar) { Remove-Item $TempTar -Force -ErrorAction SilentlyContinue }
}
