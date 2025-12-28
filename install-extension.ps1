# Phishing Detection Extension - Installation Helper
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Phishing Detection Extension Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if icons exist
$icon16 = "icons\icon16.png"
$icon48 = "icons\icon48.png"
$icon128 = "icons\icon128.png"

if (-not (Test-Path $icon16) -or -not (Test-Path $icon48) -or -not (Test-Path $icon128)) {
    Write-Host "⚠️  Icons not found!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please generate icons first:" -ForegroundColor Yellow
    Write-Host "1. Open 'create-icons.html' in your browser" -ForegroundColor White
    Write-Host "2. Click 'Generate Icons' button" -ForegroundColor White
    Write-Host "3. Download all three icon files to the 'icons' folder" -ForegroundColor White
    Write-Host ""
    Write-Host "Opening icon generator..." -ForegroundColor Green
    Start-Process "create-icons.html"
    Write-Host ""
    Write-Host "Press any key after you've created the icons..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}

Write-Host ""
Write-Host "Choose your browser:" -ForegroundColor Cyan
Write-Host "1. Google Chrome" -ForegroundColor White
Write-Host "2. Microsoft Edge" -ForegroundColor White
Write-Host "3. Firefox" -ForegroundColor White
Write-Host ""
$choice = Read-Host "Enter your choice (1-3)"

$projectPath = (Get-Location).Path

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Opening Chrome Extensions page..." -ForegroundColor Green
        Write-Host ""
        Write-Host "Instructions:" -ForegroundColor Cyan
        Write-Host "1. Enable 'Developer mode' (toggle in top-right)" -ForegroundColor White
        Write-Host "2. Click 'Load unpacked'" -ForegroundColor White
        Write-Host "3. Select this folder: $projectPath" -ForegroundColor White
        Write-Host ""
        Start-Process "chrome://extensions/"
    }
    "2" {
        Write-Host ""
        Write-Host "Opening Edge Extensions page..." -ForegroundColor Green
        Write-Host ""
        Write-Host "Instructions:" -ForegroundColor Cyan
        Write-Host "1. Enable 'Developer mode' (toggle in top-right)" -ForegroundColor White
        Write-Host "2. Click 'Load unpacked'" -ForegroundColor White
        Write-Host "3. Select this folder: $projectPath" -ForegroundColor White
        Write-Host ""
        Start-Process "edge://extensions/"
    }
    "3" {
        Write-Host ""
        Write-Host "Opening Firefox Debugging page..." -ForegroundColor Green
        Write-Host ""
        Write-Host "Instructions:" -ForegroundColor Cyan
        Write-Host "1. Click 'This Firefox' tab" -ForegroundColor White
        Write-Host "2. Click 'Load Temporary Add-on'" -ForegroundColor White
        Write-Host "3. Select 'manifest.json' from: $projectPath" -ForegroundColor White
        Write-Host ""
        Start-Process "about:debugging"
    }
    default {
        Write-Host "Invalid choice!" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "✅ Setup complete! Follow the instructions above to load the extension." -ForegroundColor Green
Write-Host ""


