# Debugging Guide

## If the "Analyze Current Page" button doesn't work:

### Step 1: Check Browser Console
1. **Right-click** on the extension popup
2. Select **"Inspect"** or **"Inspect Popup"**
3. Go to the **Console** tab
4. Click the "Analyze Current Page" button again
5. Look for any error messages (they will be in red)

### Step 2: Check Background Script
1. Open browser extensions page:
   - Chrome: `chrome://extensions/` → Find your extension → Click "Service Worker" or "background page"
   - Firefox: `about:debugging` → This Firefox → Find your extension → Click "Inspect"
2. Check the console for errors

### Step 3: Verify Extension is Loaded
1. Make sure the extension is **enabled** in your browser
2. Check that all files are present:
   - manifest.json
   - popup.html
   - popup.js
   - popup.css
   - background.js
   - content.js
   - icons folder with all 3 icon files

### Step 4: Common Issues

**Issue: "chrome.tabs is undefined"**
- Solution: Make sure "tabs" permission is in manifest.json

**Issue: "Background script not responding"**
- Solution: The extension now has a fallback - it will analyze URLs locally if background script fails

**Issue: "No URL found"**
- Solution: Make sure you're on a regular webpage (not chrome://, about:, or file:// pages)

### Step 5: Test Manually
Open browser console and run:
```javascript
chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    console.log('Current tab:', tabs[0]);
});
```

If this works, the extension should work too.

## Quick Fix
The extension now includes a **local analysis fallback** - even if the background script fails, it will still analyze URLs directly in the popup. This ensures the extension always works!


