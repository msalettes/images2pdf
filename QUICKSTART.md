# 🚀 Quick Start - Images to PDF Extension

## ✅ Extension is Ready!

Everything is set up and ready to use. Here's what you need to do:

## 📦 Install in Chrome (2 minutes)

1. **Open Chrome** and go to: `chrome://extensions/`

2. **Enable Developer Mode** (toggle in top-right corner)

3. **Click "Load unpacked"**

4. **Select this folder**:
   ```
   /Users/Matthieu.Salettes/workspace/perso/images2pdf
   ```

5. **Done!** The extension icon should appear in your toolbar

## 🧪 Test It Now

### Option 1: Use the Test Page (Recommended)

```bash
open test-page.html
```

Then:
- Click the extension icon
- Try selector: `div#gallery1`
- Click "Extract & Generate PDF"
- PDF downloads automatically! ✨

### Option 1b: Test Lazy Loading (Advanced)

```bash
open test-lazy-loading.html
```

This page demonstrates **lazy loading** - images that only load when scrolled into view:
- Images use `data-src` attributes (not loaded initially)
- The extension automatically forces them to load
- Try selector: `div#lazy-gallery`
- Watch the magic happen! 🔄

### Option 2: Try on Real Websites

1. Visit any website with images (e.g., Pinterest, Unsplash)
2. Click the extension icon
3. Enter `body` to get all images
4. Click "Extract & Generate PDF"

## 💡 Common Selectors

| What You Want | Selector to Use |
|---------------|-----------------|
| All images on page | `body` |
| Images in div with id="gallery" | `div#gallery` |
| Images in elements with class="photos" | `.photos` |
| Images in main content | `main` or `article` |

## 🎯 How It Works

```
1. You provide a CSS selector → 2. Extension finds all <img> inside →
3. Downloads the images → 4. Bundles into PDF → 5. Auto-downloads!
```

## 📁 Project Structure

```
✅ manifest.json        (Extension config)
✅ popup.html           (User interface)
✅ popup.js             (Main logic + PDF generation)
✅ content.js           (Page interaction)
✅ styles.css           (Beautiful UI)
✅ lib/jspdf.umd.min.js (PDF library)
✅ icons/               (Extension icons - 3 sizes)
✅ test-page.html       (Test page with sample images)
```

## 🔧 Troubleshooting

**"Container not found"**
- Check your CSS selector is correct
- Test in Console: `document.querySelector('your-selector')`

**No images found**
- Make sure there are `<img>` tags in the container
- Try a broader selector like `body`

**Extension not visible**
- Click puzzle icon 🧩 in Chrome toolbar
- Pin "Images to PDF" to make it visible

## 📚 More Info

- **INSTALLATION.md** - Detailed installation guide
- **README.md** - Full documentation and features
- **test-page.html** - Interactive test page

## 🎉 That's It!

You're ready to start extracting images and creating PDFs. Enjoy! 📄✨

