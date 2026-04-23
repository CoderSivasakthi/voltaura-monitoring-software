# VoltAura Local Development Starter
# Run this from: E:\voltaura - monitoring software\voltaura-backend
# Usage: .\dev-start.ps1              (starts everything)
#        .\dev-start.ps1 -Service auth  (starts only auth-service)

param(
    [string]$Service = "all"
)

$root = $PSScriptRoot
$gradlew = "$root\gradlew.bat"

function WaitForURL {
    param([string]$url, [string]$name, [int]$maxSeconds = 120)
    Write-Host "⏳ Waiting for $name to be ready at $url..." -ForegroundColor Yellow
    $elapsed = 0
    while ($elapsed -lt $maxSeconds) {
        try {
            $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
            if ($r.StatusCode -lt 500) {
                Write-Host "✅ $name is UP" -ForegroundColor Green
                return $true
            }
        } catch {}
        Start-Sleep -Seconds 3
        $elapsed += 3
    }
    Write-Host "⚠️  $name did not respond within ${maxSeconds}s" -ForegroundColor Red
    return $false
}

# ─── STEP 1: Start infrastructure ────────────────────────────────────────────
Write-Host ""
Write-Host "════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  VoltAura Dev Environment Starting" -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "▶  Starting infrastructure (Postgres, Redis, Kafka)..." -ForegroundColor Cyan
docker compose -f "$root\docker-compose-infra.yml" up -d
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to start infrastructure containers. Is Docker Desktop running?" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Infrastructure containers started." -ForegroundColor Green
Start-Sleep -Seconds 10

# ─── STEP 2: Build ────────────────────────────────────────────────────────────
Write-Host ""
Write-Host "▶  Building all services (skipping tests)..." -ForegroundColor Cyan
& $gradlew build -x test
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed. Check errors above." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Build complete." -ForegroundColor Green

# ─── STEP 3: Launch services in separate terminals ────────────────────────────
function StartService {
    param([string]$name, [string]$task)
    Write-Host "▶  Starting $name..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root'; .\gradlew.bat $task --console=plain" -WindowStyle Normal
}

if ($Service -eq "all" -or $Service -eq "auth") {
    StartService "auth-service" ":auth-service:bootRun"
    Start-Sleep -Seconds 5
}
if ($Service -eq "all" -or $Service -eq "gateway") {
    StartService "api-gateway" ":api-gateway:bootRun"
}
if ($Service -eq "all" -or $Service -eq "attendance") {
    StartService "attendance-service" ":attendance-service:bootRun"
}
if ($Service -eq "all" -or $Service -eq "location") {
    StartService "location-service" ":location-service:bootRun"
}
if ($Service -eq "all" -or $Service -eq "notification") {
    StartService "notification-service" ":notification-service:bootRun"
}
if ($Service -eq "all" -or $Service -eq "analytics") {
    StartService "analytics-service" ":analytics-service:bootRun"
}
if ($Service -eq "all" -or $Service -eq "fraud") {
    StartService "anti-fraud-engine" ":anti-fraud-engine:bootRun"
}

Write-Host ""
Write-Host "════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host "  Services are starting in separate windows." -ForegroundColor Green
Write-Host "  Auth Service:     http://localhost:8081" -ForegroundColor White
Write-Host "  API Gateway:      http://localhost:8080" -ForegroundColor White
Write-Host "  Attendance Svc:   http://localhost:8082" -ForegroundColor White
Write-Host "  Location Svc:     http://localhost:8083" -ForegroundColor White
Write-Host "  Notification Svc: http://localhost:8084" -ForegroundColor White
Write-Host "  Analytics Svc:    http://localhost:8085" -ForegroundColor White
Write-Host "  Anti-Fraud Eng:   http://localhost:8087" -ForegroundColor White
Write-Host "════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend: cd ..\frontend && npm run dev  →  http://localhost:3000" -ForegroundColor Cyan
