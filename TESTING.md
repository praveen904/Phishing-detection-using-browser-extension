# Testing Guide - Phishing Detection Extension

## Step 1: Verify Extension is Installed

1. **Check Extension Icon**: Look for the extension icon in your browser toolbar
2. **Click the Icon**: The popup should open showing the analysis interface

## Step 2: Test with Current Page

1. **Open any website** (e.g., `https://www.google.com`)
2. **Click the extension icon**
3. **Click "Analyze Current Page"** button
4. You should see:
   - ✅ Status: "SAFE URL" (green) for legitimate sites
   - Risk Score: Low (0-30)
   - Issues Found: Usually 0 for safe sites

## Step 3: Test with Suspicious URLs

### Test Case 1: URL Shortener (Should Flag)
```
https://bit.ly/example123
```
**Expected Result**: 
- ⚠️ Warning or Suspicious status
- Risk Score: 20+ (URL shortening detected)
- Issue: "URL shortening service detected"

### Test Case 2: Suspicious TLD (Should Flag)
```
http://example.tk/login
```
**Expected Result**:
- ⚠️ Warning status
- Risk Score: 25+ (Suspicious TLD)
- Issue: "Suspicious top-level domain detected"

### Test Case 3: HTTP Instead of HTTPS (Should Flag)
```
http://example.com/verify-account
```
**Expected Result**:
- ⚠️ Warning status
- Risk Score: 20+ (Not secure)
- Issue: "Connection is not secure (HTTP instead of HTTPS)"

### Test Case 4: IP Address (Should Flag)
```
http://192.168.1.1/login
```
**Expected Result**:
- ⚠️ Warning or Phishing status
- Risk Score: 30+ (IP address detected)
- Issue: "IP address used instead of domain name"

### Test Case 5: Suspicious Keywords (Should Flag)
```
https://example.com/verify-account-urgent-update
```
**Expected Result**:
- ⚠️ Warning status
- Risk Score: 15+ (Keywords detected)
- Issue: "X suspicious keyword(s) found in URL"

### Test Case 6: Safe Legitimate Site (Should Pass)
```
https://www.google.com
https://www.github.com
https://www.microsoft.com
```
**Expected Result**:
- ✅ Safe status (green)
- Risk Score: Low (0-30)
- No major issues

## Step 4: Test Warning Banner

1. Visit a suspicious URL (like `http://example.tk/verify`)
2. The extension should automatically show a **warning banner** at the top of the page
3. Banner should display:
   - Warning message
   - Risk score
   - List of issues
   - Close button (✕)

## Step 5: Test Real-Time Detection

1. Navigate to different websites
2. The extension should automatically analyze each page
3. Check the popup after each navigation to see updated results

## Step 6: Test Edge Cases

### Test with Localhost
```
http://localhost:3000
```
**Expected**: Should analyze but may show HTTP warning

### Test with File URLs
```
file:///C:/test.html
```
**Expected**: May show errors (normal for file:// URLs)

## What to Look For

### ✅ Working Correctly:
- Popup opens and shows analysis
- Risk scores are calculated (0-100)
- Issues are listed when found
- Warning banners appear on suspicious sites
- Safe sites show green status
- Suspicious sites show yellow/orange status
- Phishing sites show red status

### ❌ Potential Issues:
- Extension icon not visible → Check if extension is enabled
- Popup shows errors → Check browser console (F12)
- No analysis results → Check background script is running
- Warning banner not appearing → Check content script permissions

## Debugging

### Check Browser Console:
1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Look for any error messages
4. Check **Extensions** tab (Chrome) or **Debugging** (Firefox)

### Check Extension Logs:
- **Chrome**: Go to `chrome://extensions/` → Click "Service Worker" link
- **Firefox**: Go to `about:debugging` → Click "Inspect" button

## Quick Test Checklist

- [ ] Extension icon appears in toolbar
- [ ] Popup opens when clicking icon
- [ ] "Analyze Current Page" button works
- [ ] Safe sites show green status
- [ ] Suspicious URLs show warnings
- [ ] Risk scores are displayed
- [ ] Issues list shows problems found
- [ ] Warning banner appears on suspicious pages
- [ ] Extension works on page navigation

## Sample Test URLs

### Safe URLs (Should Pass):
- `https://www.google.com`
- `https://www.github.com`
- `https://www.microsoft.com`
- `https://www.wikipedia.org`

### Suspicious URLs (Should Flag):
- `http://example.tk` (Suspicious TLD + HTTP)
- `https://bit.ly/abc123` (URL shortener)
- `http://192.168.1.1/login` (IP address)
- `https://example.com/verify-urgent-update` (Suspicious keywords)

---

**Note**: These are test examples. In real use, the extension will analyze any URL you visit automatically.


