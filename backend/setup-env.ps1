# PowerShell script to create .env file for One backend
# Usage: .\setup-env.ps1

Write-Host "=== One Backend Environment Setup ===" -ForegroundColor Cyan
Write-Host ""

if (Test-Path .env) {
    Write-Host "⚠️  .env file already exists!" -ForegroundColor Yellow
    $overwrite = Read-Host "Overwrite? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "Cancelled." -ForegroundColor Red
        exit
    }
}

Write-Host "Creating .env file..." -ForegroundColor Green

$envContent = @"
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
# Option 1: Local MongoDB (if installed locally)
MONGODB_URI=mongodb://localhost:27017/one-cosmetics

# Option 2: MongoDB Atlas (Cloud) - uncomment and update with your credentials:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/one-cosmetics

# CORS Configuration
CORS_ORIGIN=http://localhost:8000

# API Configuration
API_VERSION=v1
"@

$envContent | Out-File -FilePath .env -Encoding utf8

Write-Host "✅ .env file created!" -ForegroundColor Green
Write-Host ""
Write-Host "⚠️  IMPORTANT: Update MONGODB_URI in .env file:" -ForegroundColor Yellow
Write-Host "   - For local MongoDB: mongodb://localhost:27017/one-cosmetics" -ForegroundColor Gray
Write-Host "   - For MongoDB Atlas: Get connection string from https://www.mongodb.com/cloud/atlas" -ForegroundColor Gray
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env file and set your MongoDB URI" -ForegroundColor White
Write-Host "2. Make sure MongoDB is running (or use Atlas)" -ForegroundColor White
Write-Host "3. Run: npm run dev" -ForegroundColor White
Write-Host ""

