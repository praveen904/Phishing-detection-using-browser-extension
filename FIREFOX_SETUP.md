# Firefox Installation Instructions

Firefox uses Manifest V2 format, so you need to use a different manifest file.

## Quick Setup for Firefox:

1. **Rename the manifest file:**
   - Temporarily rename `manifest.json` to `manifest.chrome.json` (backup)
   - Rename `manifest.firefox.json` to `manifest.json`

2. **Load the extension:**
   - Open Firefox
   - Go to `about:debugging`
   - Click "This Firefox" tab
   - Click "Load Temporary Add-on"
   - Select `manifest.json` from this folder
   - ✅ Extension installed!

## Alternative: Use Both Browsers

If you want to use the extension in both Chrome and Firefox:

- **For Chrome/Edge:** Use `manifest.json` (Manifest V3)
- **For Firefox:** Use `manifest.firefox.json` (Manifest V2)

Just rename the appropriate file to `manifest.json` before loading in each browser.

## Note

The extension functionality is identical in both browsers - only the manifest format differs due to browser compatibility requirements.


