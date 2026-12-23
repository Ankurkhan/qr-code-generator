# QR Code Generator

![QR Code Generator](docs/preview.svg)

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Status](https://img.shields.io/badge/Status-Active-brightgreen.svg)

A simple daily-use web tool that turns any link or text into a QR code you can download and share.

**Live demo:** https://ankurkhan.github.io/qr-code-generator/

## Features
- QR code updates live as you type
- Three sizes: small, medium and large
- Custom QR colour and background colour
- One-click PNG download
- Works on mobile and desktop

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Roadmap
- [ ] Wi-Fi QR mode (network name + password)
- [ ] WhatsApp chat link QR mode
- [ ] Logo in the centre of the QR

## Built with
HTML, CSS and vanilla JavaScript, with the qrcode-generator library via CDN.
