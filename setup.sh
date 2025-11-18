#!/bin/bash

# Setup script for Images to PDF Chrome Extension

echo "🚀 Setting up Images to PDF Chrome Extension..."
echo ""

# Check if lib directory exists
if [ ! -d "lib" ]; then
  echo "📁 Creating lib directory..."
  mkdir -p lib
fi

# Check if icons directory exists
if [ ! -d "icons" ]; then
  echo "📁 Creating icons directory..."
  mkdir -p icons
fi

# Download jsPDF if not exists
if [ ! -f "lib/jspdf.umd.min.js" ]; then
  echo "📥 Downloading jsPDF library..."
  curl -o lib/jspdf.umd.min.js https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js
  echo "✅ jsPDF downloaded"
else
  echo "✅ jsPDF already exists"
fi

# Generate icons if they don't exist
if [ ! -f "icons/icon16.png" ] || [ ! -f "icons/icon48.png" ] || [ ! -f "icons/icon128.png" ]; then
  echo "🎨 Generating icons..."
  node generate-icons.js
else
  echo "✅ Icons already exist"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Open Chrome and go to chrome://extensions/"
echo "2. Enable 'Developer mode' (toggle in top right)"
echo "3. Click 'Load unpacked'"
echo "4. Select this directory: $(pwd)"
echo ""
echo "🧪 To test the extension:"
echo "1. Open test-page.html in your browser"
echo "2. Click the extension icon"
echo "3. Try different CSS selectors (e.g., 'div#gallery', 'body')"
echo ""

