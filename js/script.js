document.addEventListener("DOMContentLoaded", function () {
  const textInput = document.getElementById("qr-text-input");
  const charCounter = document.getElementById("char-counter");
  const generateBtn = document.getElementById("generate-btn");
  const copyBtn = document.getElementById("copy-btn");
  const clearBtn = document.getElementById("clear-btn");
  const downloadBtn = document.getElementById("download-btn");
  const qrOutput = document.getElementById("qr-output");
  const qrFrame = document.getElementById("qr-frame");
  const qrPlaceholder = document.getElementById("qr-placeholder");
  const errorMessage = document.getElementById("error-message");
  const statusMessage = document.getElementById("status-message");

  let statusTimer = null;

  function updateCharacterCount() {
    const length = textInput.value.length;
    const label = length === 1 ? "character" : "characters";
    charCounter.textContent = length + " " + label;
  }

  function showError(message) {
    clearStatus();
    errorMessage.textContent = message;
    errorMessage.hidden = false;
  }

  function clearError() {
    errorMessage.textContent = "";
    errorMessage.hidden = true;
  }

  function showStatus(message) {
    clearError();
    statusMessage.textContent = message;
    statusMessage.hidden = false;

    if (statusTimer) {
      clearTimeout(statusTimer);
    }

    statusTimer = setTimeout(function () {
      clearStatus();
    }, 2500);
  }

  function clearStatus() {
    statusMessage.textContent = "";
    statusMessage.hidden = true;
  }

  function resetPreview() {
    qrOutput.innerHTML = "";
    qrFrame.hidden = true;
    qrPlaceholder.hidden = false;
    downloadBtn.disabled = true;
  }

  function generateQRCode() {
    const rawText = textInput.value;

    if (rawText.trim() === "") {
      resetPreview();
      showError("Please enter some text, a URL, email, or phone number first.");
      textInput.focus();
      return;
    }

    if (typeof QRCode === "undefined") {
      resetPreview();
      showError("QR code library could not be loaded. Please check your internet connection.");
      return;
    }

    clearError();
    clearStatus();
    qrOutput.innerHTML = "";

    try {
      new QRCode(qrOutput, {
        text: rawText,
        width: 220,
        height: 220,
        colorDark: "#0f172a",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.M,
      });

      const generatedImage = qrOutput.querySelector("img");
      if (generatedImage) {
        generatedImage.alt = "Generated QR code";
      }

      qrPlaceholder.hidden = true;
      qrFrame.hidden = false;
      downloadBtn.disabled = false;
    } catch (error) {
      resetPreview();
      showError("Could not generate QR code. The entered text may exceed QR capacity.");
    }
  }

  function downloadQRCode() {
    if (downloadBtn.disabled) {
      return;
    }

    const canvas = qrOutput.querySelector("canvas");
    const image = qrOutput.querySelector("img");
    const quietZone = 24;
    const exportCanvas = document.createElement("canvas");
    const context = exportCanvas.getContext("2d");

    if (!context) {
      showError("Unable to export QR code image in this browser.");
      return;
    }

    function triggerDownload(dataUrl) {
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "my-qrcode.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    if (canvas && canvas.width > 0 && canvas.height > 0) {
      exportCanvas.width = canvas.width + quietZone * 2;
      exportCanvas.height = canvas.height + quietZone * 2;
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      context.drawImage(canvas, quietZone, quietZone);
      triggerDownload(exportCanvas.toDataURL("image/png"));
      return;
    }

    if (image && image.src) {
      const width = image.naturalWidth || 220;
      const height = image.naturalHeight || 220;
      exportCanvas.width = width + quietZone * 2;
      exportCanvas.height = height + quietZone * 2;
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      context.drawImage(image, quietZone, quietZone, width, height);
      triggerDownload(exportCanvas.toDataURL("image/png"));
      return;
    }

    showError("No QR code is available to download yet.");
  }

  function fallbackCopy(text) {
    const tempTextarea = document.createElement("textarea");
    tempTextarea.value = text;
    tempTextarea.setAttribute("readonly", "");
    tempTextarea.style.position = "absolute";
    tempTextarea.style.left = "-9999px";
    document.body.appendChild(tempTextarea);
    tempTextarea.select();

    try {
      const copied = document.execCommand("copy");
      document.body.removeChild(tempTextarea);
      if (copied) {
        showStatus("Text copied to clipboard!");
      } else {
        showError("Unable to copy text. Please copy it manually.");
      }
    } catch (error) {
      document.body.removeChild(tempTextarea);
      showError("Unable to copy text. Please copy it manually.");
    }
  }

  function copyTextToClipboard() {
    const text = textInput.value;

    if (text.trim() === "") {
      showError("Please enter some text before copying.");
      textInput.focus();
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showStatus("Text copied to clipboard!");
        },
        function () {
          fallbackCopy(text);
        }
      );
      return;
    }

    fallbackCopy(text);
  }

  function clearAll() {
    textInput.value = "";
    updateCharacterCount();
    clearError();
    clearStatus();
    resetPreview();
    textInput.focus();
  }

  textInput.addEventListener("input", function () {
    updateCharacterCount();
    if (!errorMessage.hidden) {
      clearError();
    }
  });

  textInput.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      generateQRCode();
    }
  });

  generateBtn.addEventListener("click", generateQRCode);
  copyBtn.addEventListener("click", copyTextToClipboard);
  clearBtn.addEventListener("click", clearAll);
  downloadBtn.addEventListener("click", downloadQRCode);

  updateCharacterCount();
  resetPreview();
});
