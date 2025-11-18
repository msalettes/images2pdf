document.addEventListener('DOMContentLoaded', function() {
  const extractBtn = document.getElementById('extractBtn');
  const cssSelectorInput = document.getElementById('cssSelector');
  const pdfNameInput = document.getElementById('pdfName');
  const statusDiv = document.getElementById('status');
  const progressDiv = document.getElementById('progress');
  const btnText = document.querySelector('.btn-text');
  const loader = document.querySelector('.loader');

  extractBtn.addEventListener('click', async function() {
    const cssSelector = cssSelectorInput.value.trim();
    const pdfName = pdfNameInput.value.trim() || 'images';

    if (!cssSelector) {
      showStatus('Please enter a CSS selector', 'error');
      return;
    }

    try {
      // Disable button and show loading
      extractBtn.disabled = true;
      btnText.style.display = 'none';
      loader.style.display = 'block';
      progressDiv.style.display = 'block';
      showStatus('Extracting images...', 'info');

      // Get the active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      // Execute content script to extract images
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: extractImages,
        args: [cssSelector]
      });

      const imageUrls = results[0].result;

      if (!imageUrls || imageUrls.length === 0) {
        showStatus('No images found in the specified container', 'error');
        resetButton();
        return;
      }

      showStatus(`Found ${imageUrls.length} image(s). Downloading...`, 'info');

      // Download all images as base64
      const images = await downloadImages(imageUrls);

      if (images.length === 0) {
        showStatus('Failed to download images', 'error');
        resetButton();
        return;
      }

      showStatus(`Downloaded ${images.length} image(s). Generating PDF...`, 'info');

      // Generate PDF
      await generatePDF(images, pdfName);

      showStatus(`✅ PDF generated successfully! (${images.length} images)`, 'success');
      resetButton();

    } catch (error) {
      console.error('Error:', error);
      showStatus(`Error: ${error.message}`, 'error');
      resetButton();
    }
  });

  function resetButton() {
    extractBtn.disabled = false;
    btnText.style.display = 'inline';
    loader.style.display = 'none';
    progressDiv.style.display = 'none';
  }

  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = `status show ${type}`;
  }
});

// Function to be injected into the page
function extractImages(cssSelector) {
  const container = document.querySelector(cssSelector);

  if (!container) {
    throw new Error(`Container not found: ${cssSelector}`);
  }

  const images = container.querySelectorAll('img');
  const imageUrls = [];

  images.forEach(img => {
    // Get the actual image URL (handle srcset, data-src, etc.)
    let url = img.currentSrc || img.src;

    if (url && !url.startsWith('data:')) {
      // Convert relative URLs to absolute
      if (!url.startsWith('http')) {
        url = new URL(url, window.location.href).href;
      }
      imageUrls.push(url);
    } else if (url && url.startsWith('data:')) {
      // Include data URLs directly
      imageUrls.push(url);
    }
  });

  return imageUrls;
}

// Download images and convert to base64
async function downloadImages(imageUrls) {
  const images = [];

  for (const url of imageUrls) {
    try {
      if (url.startsWith('data:')) {
        // Already a data URL
        images.push({
          data: url,
          width: 0,
          height: 0
        });
      } else {
        // Fetch the image
        const response = await fetch(url);
        const blob = await response.blob();

        // Convert to base64
        const base64 = await blobToBase64(blob);

        // Get image dimensions
        const dimensions = await getImageDimensions(base64);

        images.push({
          data: base64,
          width: dimensions.width,
          height: dimensions.height
        });
      }
    } catch (error) {
      console.error(`Failed to download image: ${url}`, error);
      // Continue with other images
    }
  }

  return images;
}

// Convert blob to base64
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Get image dimensions
function getImageDimensions(base64) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = reject;
    img.src = base64;
  });
}

// Generate PDF using jsPDF
async function generatePDF(images, filename) {
  const { jsPDF } = window.jspdf;

  // Create PDF in A4 format
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const maxWidth = pageWidth - (2 * margin);
  const maxHeight = pageHeight - (2 * margin);

  for (let i = 0; i < images.length; i++) {
    const image = images[i];

    if (i > 0) {
      pdf.addPage();
    }

    try {
      // Calculate dimensions to fit within page while maintaining aspect ratio
      let imgWidth = image.width;
      let imgHeight = image.height;

      // If dimensions are not available, use default
      if (imgWidth === 0 || imgHeight === 0) {
        imgWidth = maxWidth;
        imgHeight = maxHeight;
      }

      const ratio = Math.min(maxWidth / imgWidth, maxHeight / imgHeight);
      imgWidth = imgWidth * ratio;
      imgHeight = imgHeight * ratio;

      // Center the image on the page
      const x = (pageWidth - imgWidth) / 2;
      const y = (pageHeight - imgHeight) / 2;

      pdf.addImage(image.data, 'JPEG', x, y, imgWidth, imgHeight);
    } catch (error) {
      console.error(`Failed to add image ${i + 1} to PDF:`, error);
    }
  }

  // Save the PDF
  pdf.save(`${filename}.pdf`);
}

