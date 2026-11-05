# Installation Guide - Images to PDF Chrome Extension

## Quick Start (Already Set Up!)

Your extension is ready to use! All dependencies have been installed and icons have been generated.

## Load Extension in Chrome

1. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/`
   - Or click the puzzle icon (🧩) in Chrome toolbar → "Manage Extensions"

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to and select this directory:
     ```
     /Users/Matthieu.Salettes/workspace/perso/images2pdf
     ```
   - Click "Select" or "Open"

4. **Verify Installation**
   - You should see "Images to PDF" extension card
   - The extension icon should appear in your Chrome toolbar
   - If you don't see it, click the puzzle icon (🧩) and pin the extension

## Test the Extension

### Method 1: Use the Test Page (Regular Images)

1. Open `test-page.html` in Chrome:
   ```bash
   open test-page.html
   ```

2. Click the extension icon in your toolbar

3. Try these CSS selectors:
   - `div#gallery1` - Extract 6 landscape images
   - `div#gallery2` - Extract 4 urban images
   - `.gallery` - Extract all 10 gallery images
   - `body` - Extract all 11 images (including outside galleries)

4. Click "Extract & Generate PDF"

5. The PDF will automatically download!

### Method 1b: Test Lazy Loading

1. Open `test-lazy-loading.html` in Chrome:
   ```bash
   open test-lazy-loading.html
   ```

2. Notice the images below the fold are NOT loaded (grey placeholders)

3. Click the extension icon

4. Try selector: `div#lazy-gallery`

5. Watch as the extension:
   - Detects lazy-loaded images
   - Forces them into viewport
   - Waits for them to load
   - Creates the PDF with all images! 🔄

This demonstrates the extension's smart lazy loading detection!

### Method 2: Test on Any Website

1. Navigate to any website with images (e.g., https://unsplash.com)

2. Inspect the page to find a container with images:
   - Right-click on the page → "Inspect"
   - Find a div or section that contains images
   - Note its ID or class

3. Click the extension icon

4. Enter the CSS selector (e.g., `div.photos-grid`)

5. Click "Extract & Generate PDF"

## How to Use

### CSS Selector Examples

| Selector | Description | Example |
|----------|-------------|---------|
| `div#toto` | Images inside `<div id="toto">` | Specific container by ID |
| `.gallery` | Images inside elements with class "gallery" | Any element with that class |
| `body` | All images on the page | Get everything |
| `article img` | Images inside `<article>` tags | Nested selector |
| `div.container > img` | Direct child images only | Direct descendants |

### Tips for Best Results

1. **Find the Right Container**
   - Use Chrome DevTools (F12) to inspect the page
   - Look for a container (div, section, etc.) that wraps the images
   - Copy its ID or class name

2. **Test Your Selector**
   - Open DevTools Console (F12)
   - Type: `document.querySelectorAll('your-selector img')`
   - This shows how many images will be extracted

3. **Handle Multiple Containers**
   - Use a class selector to target multiple containers
   - Example: `.photo-grid` will get images from all elements with that class

4. **Common Selectors**
   - Social media posts: Try `article`, `.post`, or `[role="article"]`
   - Image galleries: Try `.gallery`, `.photos`, `.images`, or `.grid`
   - Blog content: Try `.content`, `.post-content`, or `main`

## Troubleshooting

### Extension Icon Not Visible
- Click the puzzle icon (🧩) in Chrome toolbar
- Find "Images to PDF" and click the pin icon
- The extension icon will appear in the toolbar

### "Container not found" Error
- Verify the CSS selector is correct
- Check if the container exists on the page
- Test in DevTools Console: `document.querySelector('your-selector')`

### No Images Found
- Make sure the container has `<img>` tags
- Check if images are lazy-loaded (scroll down first)
- Try a broader selector like `body`

### Images Not Downloading (CORS Errors)
- Some websites block external access to images
- This is a security feature and can't be bypassed
- The extension will skip blocked images and continue with others

### PDF Generation Fails
- Check browser console for errors (F12 → Console tab)
- Try with fewer images first
- Some images might be too large

### Extension Not Working After Chrome Update
- Go to `chrome://extensions/`
- Click the refresh icon (🔄) on the extension card
- Or remove and reload the extension

## Updating the Extension

If you make changes to the code:

1. Save your changes
2. Go to `chrome://extensions/`
3. Click the refresh icon (🔄) on the extension card
4. The changes will be applied immediately

## Uninstalling

1. Go to `chrome://extensions/`
2. Find "Images to PDF"
3. Click "Remove"
4. Confirm removal

## Need Help?

Check the README.md file for more detailed information about the extension's features and architecture.

## Files Structure

```
images2pdf/
├── manifest.json           # Extension configuration
├── popup.html             # Extension UI
├── popup.js               # Main logic
├── content.js             # Page interaction
├── styles.css             # Styling
├── lib/
│   └── jspdf.umd.min.js  # PDF library
├── icons/
│   ├── icon16.png         # Toolbar icon
│   ├── icon48.png         # Extension page icon
│   └── icon128.png        # Chrome Web Store icon
├── test-page.html         # Test page
├── generate-icons.js      # Icon generator
├── setup.sh               # Setup script
├── README.md              # Documentation
└── INSTALLATION.md        # This file
```

Enjoy using Images to PDF! 📄✨

