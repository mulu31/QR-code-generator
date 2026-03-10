// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  const form = document.getElementById("generate-form");
  const qr = document.getElementById("qrcode");

  // Check if elements exist
  if (!form) {
    console.error('Form element not found!');
    return;
  }

  if (!qr) {
    console.error('QR code element not found!');
    return;
  }

  // Button submit
  const onGenerateSubmit = (e) => {
    // Prevent default form submission
    e.preventDefault();
    e.stopPropagation();

    clearUI();

    const url = document.getElementById("url").value;
    const size = document.getElementById("size").value;

    // Validate url
    if (url === "") {
      alert("Please enter a URL");
      return false;
    } else {
      showSpinner();
      
      // Show spinner for 1 sec
      setTimeout(() => {
        hideSpinner();
        generateQRCode(url, size);
        
        // Generate the save button after the qr code image src is ready
        setTimeout(() => {
          const canvas = qr.querySelector("canvas");
          if (canvas) {
            const saveUrl = canvas.toDataURL();
            createSaveBtn(saveUrl);
          }
        }, 100);
      }, 1000);
    }
    
    return false;
  };

  // Add submit event listener
  form.addEventListener("submit", onGenerateSubmit);

  // Generate QR code
  const generateQRCode = (url, size) => {
    // Clear previous QR code
    qr.innerHTML = "";
    
    // Create new QR code
    new QRCode(qr, {
      text: url,
      width: size,
      height: size,
    });
  };

  // Clear QR code and save button
  const clearUI = () => {
    qr.innerHTML = "";
    const saveBtn = document.getElementById("save-link");
    if (saveBtn) {
      saveBtn.remove();
    }
  };

  // Show spinner
  const showSpinner = () => {
    const spinner = document.getElementById("spinner");
    if (spinner) {
      spinner.style.display = "block";
    }
  };

  // Hide spinner
  const hideSpinner = () => {
    const spinner = document.getElementById("spinner");
    if (spinner) {
      spinner.style.display = "none";
    }
  };

  // Create save button to download QR code as image
  const createSaveBtn = (saveUrl) => {
    // Remove existing save button if any
    const existingBtn = document.getElementById("save-link");
    if (existingBtn) {
      existingBtn.remove();
    }
    
    const link = document.createElement("a");
    link.id = "save-link";
    link.innerHTML = "Save Image";
    link.href = saveUrl;
    link.download = "qrcode.png";

    document.getElementById("generated").appendChild(link);
  };

  // Hide spinner on initial load
  hideSpinner();
  
  console.log('QR Code Generator initialized');
});