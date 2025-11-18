// Content script for Images to PDF extension
// This script runs on all pages and can access the DOM

console.log('Images to PDF content script loaded');

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractImages') {
    try {
      const images = extractImagesFromContainer(request.selector);
      sendResponse({ success: true, images: images });
    } catch (error) {
      sendResponse({ success: false, error: error.message });
    }
  }
  return true; // Keep the message channel open for async response
});

function extractImagesFromContainer(cssSelector) {
  const container = document.querySelector(cssSelector);

  if (!container) {
    throw new Error(`Container not found: ${cssSelector}`);
  }

  const images = container.querySelectorAll('img');
  const imageUrls = [];

  images.forEach(img => {
    let url = img.currentSrc || img.src;

    if (url && !url.startsWith('data:')) {
      // Convert relative URLs to absolute
      if (!url.startsWith('http')) {
        url = new URL(url, window.location.href).href;
      }
      imageUrls.push(url);
    } else if (url && url.startsWith('data:')) {
      imageUrls.push(url);
    }
  });

  return imageUrls;
}

