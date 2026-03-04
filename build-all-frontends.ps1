# Build frontend for Front service (React app serves all UI)
# PowerShell script for Windows

# Colors for output
$Green = 'Green'
$Red = 'Red'
$Yellow = 'Yellow'

Write-Host "========================================" -ForegroundColor $Yellow
Write-Host "DCIF — Build Frontend (Front Service)" -ForegroundColor $Yellow
Write-Host "========================================" -ForegroundColor $Yellow

# Get script directory
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# Define the module
$module = @{ name = 'front'; port = 3000 }

$moduleRoot = "$scriptDir\$($module.name)"
$frontendDir = "$moduleRoot\frontend"
$distDir = "$frontendDir\dist"
$staticDir = "$moduleRoot\src\main\resources\static"

Write-Host "`n[*] Building $($module.name) frontend..." -ForegroundColor $Yellow

# Check if frontend directory exists
if (-not (Test-Path $frontendDir)) {
    Write-Host "    ERROR: Frontend directory not found: $frontendDir" -ForegroundColor $Red
    exit 1
}

# Install dependencies
Write-Host "    → Installing npm dependencies..." -ForegroundColor 'Cyan'
Push-Location $frontendDir
& npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "    ERROR: npm install failed" -ForegroundColor $Red
    Pop-Location
    exit 1
}

# Build
Write-Host "    → Building with Vite..." -ForegroundColor 'Cyan'
& npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "    ERROR: npm build failed" -ForegroundColor $Red
    Pop-Location
    exit 1
}
Pop-Location

# Check if dist was created
if (-not (Test-Path $distDir)) {
    Write-Host "    ERROR: dist directory not found after build" -ForegroundColor $Red
    exit 1
}

# Create static directory if it doesn't exist
if (-not (Test-Path $staticDir)) {
    Write-Host "    → Creating static directory..." -ForegroundColor 'Cyan'
    New-Item -Path $staticDir -ItemType Directory -Force | Out-Null
}

# Clear old static files
Write-Host "    → Clearing old static files..." -ForegroundColor 'Cyan'
if (Test-Path "$staticDir\*") {
    Remove-Item -Path "$staticDir\*" -Recurse -Force
}

# Copy dist to static
Write-Host "    → Copying dist to Spring Boot static..." -ForegroundColor 'Cyan'
Copy-Item -Path "$distDir\*" -Destination $staticDir -Recurse -Force

Write-Host "    ✓ Frontend built and deployed!" -ForegroundColor $Green
Write-Host "      - Dev server: http://localhost:$($module.port)" -ForegroundColor 'DarkGray'
Write-Host "      - Static deployed to: $staticDir" -ForegroundColor 'DarkGray'

# Summary
Write-Host "`n========================================" -ForegroundColor $Yellow
Write-Host "Build Complete" -ForegroundColor $Yellow
Write-Host "========================================" -ForegroundColor $Yellow

Write-Host "✓ Frontend built and deployed successfully!" -ForegroundColor $Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor 'Cyan'
Write-Host "  1. Start backend (e.g., cd front && ./gradlew bootRun)" -ForegroundColor 'Gray'
Write-Host "  2. Access via http://localhost:9091 (or configured port)" -ForegroundColor 'Gray'
Write-Host "  3. Or run dev server: cd front/frontend && npm run dev" -ForegroundColor 'Gray'
exit 0
