@echo off
echo ========================================
echo Phishing Detection Extension - Setup
echo ========================================
echo.

REM Check if icons exist
if not exist "icons\icon16.png" (
    echo [STEP 1] Icons need to be created first!
    echo.
    echo Opening icon generator in your browser...
    echo Please download all 3 icons to the 'icons' folder.
    echo.
    start create-icons.html
    echo.
    pause
    echo.
)

echo [STEP 2] Choose your browser:
echo.
echo 1. Google Chrome
echo 2. Microsoft Edge  
echo 3. Firefox
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Opening Chrome Extensions page...
    echo.
    echo Instructions:
    echo 1. Enable "Developer mode" (top-right toggle)
    echo 2. Click "Load unpacked"
    echo 3. Select this folder: %CD%
    echo.
    start chrome://extensions/
) else if "%choice%"=="2" (
    echo.
    echo Opening Edge Extensions page...
    echo.
    echo Instructions:
    echo 1. Enable "Developer mode" (top-right toggle)
    echo 2. Click "Load unpacked"
    echo 3. Select this folder: %CD%
    echo.
    start edge://extensions/
) else if "%choice%"=="3" (
    echo.
    echo [IMPORTANT] Firefox requires a different manifest file!
    echo.
    if exist "manifest.firefox.json" (
        echo Creating Firefox-compatible manifest...
        if exist "manifest.json" (
            copy "manifest.json" "manifest.chrome.json" >nul
        )
        copy "manifest.firefox.json" "manifest.json" >nul
        echo Done! manifest.json is now Firefox-compatible.
        echo.
    ) else (
        echo ERROR: manifest.firefox.json not found!
        echo Please make sure the file exists.
        pause
        exit
    )
    echo Opening Firefox Debugging page...
    echo.
    echo Instructions:
    echo 1. Click "This Firefox" tab
    echo 2. Click "Load Temporary Add-on"
    echo 3. Select manifest.json from: %CD%
    echo.
    echo Note: To use in Chrome later, restore manifest.chrome.json
    echo.
    start firefox about:debugging
) else (
    echo Invalid choice!
    pause
    exit
)

echo.
echo Setup complete! Follow the instructions above.
echo.
pause

