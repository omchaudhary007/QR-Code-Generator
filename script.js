let currentQRCode = null;

// Color pickers
document.getElementById("darkColor").addEventListener("change", function () {
  document.getElementById("darkColorValue").textContent =
    this.value.toUpperCase();
});

document.getElementById("lightColor").addEventListener("change", function () {
  document.getElementById("lightColorValue").textContent =
    this.value.toUpperCase();
});

// Generate QR Code
function generateQR() {
  const qrText = document.getElementById("qrText").value.trim();
  const width = parseInt(document.getElementById("width").value);
  const height = parseInt(document.getElementById("height").value);
  const darkColor = document.getElementById("darkColor").value;
  const lightColor = document.getElementById("lightColor").value;
  const errorCorrection = document.getElementById("errorCorrection").value;

  if (!qrText) {
    showMessage("Please enter some content for the QR code", "error");
    return;
  }

  if (qrText.length > 2953) {
    showMessage("Content exceeds maximum length (2953 characters)", "error");
    return;
  }

  try {
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";

    currentQRCode = new QRCode(qrContainer, {
      text: qrText,
      width: width,
      height: height,
      colorDark: darkColor,
      colorLight: lightColor,
      correctLevel: QRCode.CorrectLevel[errorCorrection],
    });

    showMessage(
      "QR code generated successfully! Ready to download.",
      "success"
    );
  } catch (error) {
    showMessage("Error generating QR code: " + error.message, "error");
  }
}

// Download QR Code
function downloadQR() {
  const canvas = document.querySelector("#qrcode canvas");

  if (!canvas) {
    showMessage("Please generate a QR code first", "error");
    return;
  }

  try {
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `qrcode-${new Date().getTime()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showMessage("QR code downloaded successfully!", "success");
  } catch (error) {
    showMessage("Error downloading QR code: " + error.message, "error");
  }
}

// Theme presets
function setTheme(theme) {
  const themes = {
    dark: { dark: "#000000", light: "#FFFFFF" },
    light: { dark: "#FFFFFF", light: "#000000" },
    neon: { dark: "#FF00FF", light: "#000000" },
    ocean: { dark: "#0066CC", light: "#E6F2FF" },
  };

  const selectedTheme = themes[theme];
  document.getElementById("darkColor").value = selectedTheme.dark;
  document.getElementById("lightColor").value = selectedTheme.light;
  document.getElementById("darkColorValue").textContent =
    selectedTheme.dark.toUpperCase();
  document.getElementById("lightColorValue").textContent =
    selectedTheme.light.toUpperCase();

  generateQR();
}

// Show status message
function showMessage(message, type) {
  const msgElement = document.getElementById("statusMessage");
  msgElement.textContent = message;
  msgElement.className = "status-message " + type;

  setTimeout(() => {
    msgElement.style.display = "none";
  }, 4000);
}

// Reset form
function resetForm() {
  document.getElementById("qrText").value = "https://example.com";
  document.getElementById("width").value = 300;
  document.getElementById("height").value = 300;
  document.getElementById("darkColor").value = "#000000";
  document.getElementById("lightColor").value = "#FFFFFF";
  document.getElementById("errorCorrection").value = "M";
  document.getElementById("darkColorValue").textContent = "#000000";
  document.getElementById("lightColorValue").textContent = "#FFFFFF";
  document.getElementById("qrcode").innerHTML = "";
  document.getElementById("statusMessage").style.display = "none";
}

// Generate initial QR code on page load
window.addEventListener("load", generateQR);
