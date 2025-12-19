# PowerShell script to start the One backend server
# Usage: .\start-server.ps1

Write-Host "Starting One Backend Server..." -ForegroundColor Cyan
Write-Host ""

# Check if .env file exists
if (-not (Test-Path .env)) {
    Write-Host "⚠️  WARNING: .env file not found!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please create a .env file with the following variables:" -ForegroundColor Yellow
    Write-Host "  PORT=3000" -ForegroundColor Gray
    Write-Host "  NODE_ENV=development" -ForegroundColor Gray
    Write-Host "  MONGODB_URI=mongodb://localhost:27017/one-cosmetics" -ForegroundColor Gray
    Write-Host "  CORS_ORIGIN=http://localhost:8000" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Or copy ENV_SETUP.md for instructions." -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Continue anyway? (y/n)"
    if ($continue -ne "y") {
        exit
    }
}

# Check Node.js version
$nodeVersion = node --version
Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green

# Check if dependencies are installed
if (-not (Test-Path node_modules)) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host ""
Write-Host "Starting server..." -ForegroundColor Cyan
Write-Host "Server will be available at: http://localhost:3000" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

# Start the server
npm run dev

