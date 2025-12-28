# Quick Setup Guide

## Step 1: Create Icons

Before installing the extension, you need to create icon files. You have two options:

### Option A: Use the Icon Generator
1. Open `create-icons.html` in your browser
2. Click "Generate Icons" button
3. Download the three icon files (icon16.png, icon48.png, icon128.png)
4. Save them in the `icons` folder

### Option B: Create Icons Manually
Create three PNG images with these sizes and save them in the `icons` folder:
- `icon16.png` - 16x16 pixels
- `icon48.png` - 48x48 pixels  
- `icon128.png` - 128x128 pixels

You can use any image editor or online tools like:
- https://www.favicon-generator.org/
- https://realfavicongenerator.net/
- Any image editor (Photoshop, GIMP, Paint, etc.)

**Suggested icon**: A shield (🛡️) or lock (🔒) symbol on a gradient background.

## Step 2: Install the Extension

### Chrome/Edge:
1. Open Chrome/Edge and go to `chrome://extensions/` or `edge://extensions/`
2. Enable "Developer mode" (toggle in top-right)
3. Click "Load unpacked"
4. Select the `Phishing Detection` folder
5. Done! The extension icon should appear in your toolbar

### Firefox:
1. Open Firefox and go to `about:debugging`
2. Click "This Firefox"
3. Click "Load Temporary Add-on"
4. Select `manifest.json` from the extension folder
5. Done!

## Step 3: Test the Extension

1. Click the extension icon in your browser toolbar
2. Click "Analyze Current Page" to test it
3. Try visiting a suspicious-looking URL to see the warning banner

## Troubleshooting

- **Icons not showing?** Make sure all three icon files are in the `icons` folder with exact names: `icon16.png`, `icon48.png`, `icon128.png`
- **Extension not loading?** Check the browser console for errors (F12)
- **Warnings not appearing?** Make sure the extension has permission to access all URLs

## Next Steps

- Customize the detection sensitivity in `background.js`
- Add more legitimate domains to the whitelist
- Integrate with external phishing databases for better detection

