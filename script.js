const qrInput = document.querySelector("#qr-input");
const qrButton = document.querySelector("#qr-btn");
const qrImage = document.querySelector("#qr-img");
const infoText = document.querySelector("#info-text");

qrButton.addEventListener("click", () => {
  const inputValue = qrInput.value.trim();

  if (!inputValue) {
    alert("Please enter some text or URL");
    return;
  }

  // Reset previous state
  qrImage.classList.remove("active");
  infoText.textContent = "Generating QR code...";

  // Small delay to show animation nicely
  setTimeout(() => {
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
      inputValue
    )}`;
    qrImage.alt = `QR Code for ${inputValue}`;
    
    qrImage.onload = () => {
      qrImage.classList.add("active");
      infoText.textContent = "Scan this QR code";
    };

    qrImage.onerror = () => {
      infoText.textContent = "Error generating QR code";
    };
  }, 300);
});

// Optional: Generate on Enter key press
qrInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    qrButton.click();
  }
});