# Quick Start Guide - Run Your Extension

## Step 1: Create Icons (Required)

**Option A: Using the HTML Generator (Easiest)**
1. Open `create-icons.html` in your web browser (double-click it)
2. The icons will auto-generate - you'll see download links
3. Click each download link to save:
   - `icon16.png` → Save to `icons` folder
   - `icon48.png` → Save to `icons` folder  
   - `icon128.png` → Save to `icons` folder

**Option B: Create Simple Icons Manually**
- Use any image editor to create 3 PNG files (16x16, 48x48, 128x128)
- Name them exactly: `icon16.png`, `icon48.png`, `icon128.png`
- Save them in the `icons` folder

## Step 2: Load Extension in Browser

### For Chrome:
1. Open Chrome
2. Go to: `chrome://extensions/`
3. Enable **"Developer mode"** (toggle in top-right)
4. Click **"Load unpacked"**
5. Select this folder: `D:\Minor project\Phishing Detection`
6. ✅ Extension is now installed!

### For Edge:
1. Open Edge
2. Go to: `edge://extensions/`
3. Enable **"Developer mode"** (toggle in top-right)
4. Click **"Load unpacked"**
5. Select this folder: `D:\Minor project\Phishing Detection`
6. ✅ Extension is now installed!

### For Firefox:
1. Open Firefox
2. Go to: `about:debugging`
3. Click **"This Firefox"** tab
4. Click **"Load Temporary Add-on"**
5. Select `manifest.json` from this folder
6. ✅ Extension is now installed!

## Step 3: Test the Extension

1. **Click the extension icon** in your browser toolbar
2. Click **"Analyze Current Page"** button
3. You should see the analysis results!

## Troubleshooting

**Icons not showing?**
- Make sure all 3 icon files are in the `icons` folder
- Check file names are exactly: `icon16.png`, `icon48.png`, `icon128.png`

**Extension won't load?**
- Check browser console (F12) for errors
- Make sure all files are in the same folder
- Verify `manifest.json` is present

**Need help?** Check `README.md` for detailed documentation.


