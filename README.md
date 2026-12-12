# QR Code Generator

A lightweight, beginner-friendly, and responsive web application that converts any text, website URL, email address, or phone number into a scannable QR code directly in your browser.

## Features

- **Instant QR Code Generation**: Convert plain text, URLs, emails, phone numbers, or notes into scannable QR codes locally in the browser.
- **Live Character Counter**: Displays the exact number of characters entered in real time.
- **PNG Download**: Download the generated QR code as a crisp `my-qrcode.png` image with a white quiet zone border for reliable scanning.
- **One-Click Copy**: Copy your entered text to the clipboard with an instant confirmation message.
- **Quick Clear & Reset**: Reset the input, character counter, and QR preview back to the initial state with one click.
- **Input Validation**: Prevents empty QR generation and displays clear, helpful feedback messages.
- **Responsive Layout**: Works smoothly on desktop computers, laptops, tablets, and mobile phones.

## Technologies Used

- **HTML5** for semantic page structure
- **CSS3** (Flexbox, Grid, CSS Variables) for styling and responsiveness
- **Vanilla JavaScript** for DOM manipulation, validation, clipboard copying, and PNG export
- **[qrcode.js](https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js)** (via CDN) for client-side QR code rendering

## Project Folder Structure

```text
qr-code-generator/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── favicon.svg
└── README.md
```

## Installation and Running Instructions

Because this project uses only static HTML, CSS, and JavaScript with a CDN library, no backend server or database setup is required.

### Option 1: Using VS Code and Live Server (Recommended)

1. Download or clone this repository to your computer.
2. Open the `qr-code-generator` folder in **Visual Studio Code**.
3. Open the **Extensions** view (`Ctrl+Shift+X` on Windows/Linux or `Cmd+Shift+X` on macOS).
4. Search for **Live Server** (by Ritwick Dey) and click **Install**.
5. Right-click `index.html` in the VS Code Explorer and select **Open with Live Server** (or click **Go Live** in the bottom-right status bar).
6. Your default browser will open the app automatically.

### Option 2: Opening Directly in a Browser

1. Locate the `qr-code-generator` folder on your computer.
2. Double-click `index.html` to open it in Chrome, Firefox, Edge, or Safari.
3. Make sure you have an active internet connection so the `qrcode.js` CDN script and Google Fonts can load.

## How to Generate and Download QR Codes

1. Type or paste any text, website URL, email address, or phone number into the **Enter Your Content** text box.
2. Watch the character counter update automatically as you type.
3. Click **Generate QR Code** (or press `Ctrl + Enter` / `Cmd + Enter`).
4. Your scannable QR code will appear inside the **Your QR Code** preview card.
5. Click **Download QR Code** to save it as `my-qrcode.png`.
6. Use **Copy Text** to copy your entered text, or **Clear** to start fresh.

## Screenshot

> _Screenshot placeholder: Add a preview image of the QR Code Generator interface here (e.g., `![QR Code Generator Preview](assets/screenshot.png)`)._

## Future Improvements

- Custom QR code foreground and background color pickers
- Selectable QR code export sizes (e.g., 256px, 512px, 1024px)
- SVG download option alongside PNG
- Dedicated quick templates for Wi-Fi credentials, vCard contacts, and calendar events
- Local history of recently generated QR codes
