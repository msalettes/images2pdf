# Images to PDF Chrome Extension

A Chrome extension that extracts all images from a container (specified by CSS selector) and bundles them into a PDF file.

## Features

- 🎯 Extract images from any container using CSS selectors
- 📄 Automatically bundle images into a PDF
- 🎨 Beautiful and modern UI
- 💪 Handles relative and absolute URLs
- 📦 Supports data URLs
- 🔄 Progress indicators and status messages
- ⚡ **Smart Lazy Loading Detection**: Automatically detects and loads lazy-loaded images
  - Forces images into viewport to trigger loading
  - Supports common lazy loading attributes (`data-src`, `data-lazy-src`, etc.)
  - Waits for images to fully load before extraction

## Installation

### Method 1: Load as Unpacked Extension (Development)

1. **Download jsPDF library**:
   ```bash
   # Create lib directory
   mkdir -p lib

   # Download jsPDF
   curl -o lib/jspdf.umd.min.js https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js
   ```

2. **Create extension icons**:
   ```bash
   mkdir -p icons
   ```
   You'll need to create three icon files:
   - `icons/icon16.png` (16x16 pixels)
   - `icons/icon48.png` (48x48 pixels)
   - `icons/icon128.png` (128x128 pixels)

3. **Load the extension in Chrome**:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in the top right)
   - Click "Load unpacked"
   - Select the `images2pdf` directory

## Usage

1. **Navigate to any webpage** with images you want to extract

2. **Click the extension icon** in your Chrome toolbar

3. **Enter a CSS selector** for the container with images:
   - Example: `div#toto` (gets images inside `<div id="toto">`)
   - Example: `.gallery` (gets images inside elements with class "gallery")
   - Example: `body` (gets all images on the page)

4. **Optional: Customize PDF name** (default is "images")

5. **Click "Extract & Generate PDF"**

6. The extension will:
   - Find all `<img>` elements within the specified container
   - Download all images
   - Create a PDF with all images (one per page)
   - Automatically download the PDF

## Examples

### Example 1: Extract from a specific div
```
Selector: div#photo-gallery
Result: Gets all images inside <div id="photo-gallery">
```

### Example 2: Extract from a class
```
Selector: .image-container
Result: Gets all images inside elements with class "image-container"
```

### Example 3: Extract from the entire page
```
Selector: body
Result: Gets all images on the page
```

## Project Structure

```
images2pdf/
├── manifest.json         # Extension configuration
├── popup.html           # Extension popup UI
├── popup.js             # Popup logic and PDF generation
├── content.js           # Content script (page interaction)
├── styles.css           # Popup styling
├── lib/
│   └── jspdf.umd.min.js # jsPDF library
├── icons/
│   ├── icon16.png       # Extension icon (16x16)
│   ├── icon48.png       # Extension icon (48x48)
│   └── icon128.png      # Extension icon (128x128)
├── test-page.html       # Interactive test page
├── test-lazy-loading.html # Lazy loading test page
├── package.json         # Project metadata
└── README.md           # This file
```

## Technical Details

### Permissions

- `activeTab`: Access to the current tab's content
- `scripting`: Ability to inject scripts into pages

### Image Handling

- Supports both absolute and relative URLs
- Converts relative URLs to absolute URLs
- Handles `data:` URLs
- Uses `currentSrc` as fallback for responsive images

### Lazy Loading Support

The extension automatically handles lazy-loaded images that don't have a `src` attribute yet:

1. **Detection**: Identifies images with empty `src` or placeholder images
2. **Attribute Check**: Looks for common lazy loading attributes:
   - `data-src`
   - `data-lazy-src`
   - `data-original`
   - `data-lazy`
   - `data-srcset`
   - `data-image`
   - `data-img`
   - `data-url`
3. **Viewport Forcing**: Scrolls each lazy image into view to trigger loading
4. **Load Waiting**: Uses MutationObserver to wait for the `src` to be populated
5. **Timeout**: Falls back after 3 seconds per image to prevent hanging

**Testing**: Use `test-lazy-loading.html` to see this feature in action!

### PDF Generation

- Uses jsPDF library
- A4 page format (portrait)
- One image per page
- Images are scaled to fit the page while maintaining aspect ratio
- Images are centered on each page

## Development

### Prerequisites

- Node.js and pnpm (for package management)
- Chrome browser

### Setup

```bash
# Install dependencies (optional, for development)
pnpm install

# Download jsPDF library
mkdir -p lib
curl -o lib/jspdf.umd.min.js https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js
```

## Troubleshooting

### "Container not found" error
- Make sure your CSS selector is valid
- Check that the container exists on the page
- Try using browser DevTools to test your selector: `document.querySelector('your-selector')`

### No images found
- Verify that there are `<img>` elements inside the container
- The extension automatically handles lazy-loaded images, so scroll position shouldn't matter
- Check the browser console for error messages
- Try a broader selector like `body` to see if any images are found

### CORS errors
- Some websites block cross-origin image requests
- The extension will skip images that can't be downloaded

### PDF is empty
- Check browser console for errors
- Ensure images are accessible and not blocked by CORS

## License

ISC

## Contributing

Feel free to open issues or submit pull requests!

