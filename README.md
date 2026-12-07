# CryptoString Studio

A client-side, cryptographically secure random string, API token, and password generator built with **React**, **Vite**, and **Tailwind CSS**, deployed continuously on **AWS Amplify**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Security](https://img.shields.io/badge/CSPRNG-Web_Crypto_API-10B981)
![Hosting](https://img.shields.io/badge/Hosted_On-AWS_Amplify-FF9900?logo=amazonaws&logoColor=white)

> **Live Demo:** `https://<YOUR_AMPLIFY_URL>` *(update after AWS Amplify deployment)*

---

## Key Features

- **Cryptographically Secure Generation (`window.crypto.getRandomValues`)**: Uses rejection sampling to prevent modulo bias and guarantees at least one character from each enabled character set when string length permits.
- **Explicit Generation Control**: Starts with a blank, unselected configuration and empty output state on load. Changing manual controls updates settings without altering output until **Generate** is clicked—while clicking any preset (**Strong Password**, **API Secret Key**, **Human-Readable Code**, **6-Digit OTP / PIN**) applies the preset and generates immediately.
- **Flexible Length & Batch Controls**: Adjust string length (`4–128` characters) via either a synchronized number input or range slider, generate batch quantities (`1–50`), and prepend optional custom prefixes (such as `sk_live_` or `tok_`).
- **Live Entropy & Strength Meter**: Computes Shannon-style bit entropy dynamically from active character pool size and target length.
- **One-Click Copy & Export**: Copy individual strings or full batches to the clipboard, or export generated output as `.TXT` or `.JSON`.
- **Zero Server Storage**: All generation, entropy calculations, and file exports happen locally in the browser.

---

## Architecture & Project Structure

Structured around a custom hook (`useStringGenerator`), pure cryptographic utilities (`generator.js`), centralized presets (`presets.js`), and modular UI components:

```text
random-string-pro/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── constants/
    │   └── presets.js
    ├── hooks/
    │   └── useStringGenerator.js
    ├── utils/
    │   └── generator.js
    └── components/
        ├── Header.jsx
        ├── OutputPanel.jsx
        └── ConfigForm.jsx