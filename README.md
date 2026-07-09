# 🎴 Contactless Smart Business Card Generator v2.0

An interactive, high-fidelity digital business card creator featuring real-time 3D dual-sided previews, customizable canvas styling, live-updating engagement telemetry, and simulated contactless smart-tap / Web NFC writing capabilities.

---

## 🚀 Live Demo & Preview
* **Development Build**: [Launch Developer App](https://ais-dev-5tppvmn6vcuxnioy3cin2i-164484258669.asia-southeast1.run.app)
* **Production Build**: [Launch Shared App](https://ais-pre-5tppvmn6vcuxnioy3cin2i-164484258669.asia-southeast1.run.app)

---

## 💡 The Problem & Vision
Physical business cards are static, easily lost, and lead to paper waste. Traditional digital alternatives are often flat, lacks premium interactive engagement, or requires proprietary hardware. 

**Smart Card v2.0** bridges the gap by providing a tactile, 3D interactive preview of a high-end physical card, coupled with a digital-first suite. Users can design custom, gorgeous cards with modern design elements (glassmorphism, radial grid-lines, and Display typography), write them digitally to simulated NFC tags, and immediately track client engagement through an integrated real-time Telemetry Dashboard.

---

## ⚡ Core Features & Capabilities

### 1. Tactile 3D Dual-Sided Card Engine
* **Interactive Perspective Rotation**: Beautiful hover-based 3D tilting mimicking realistic material reflections.
* **Seamless Card Flipping**: Clean 180° rotation powered by hardware-accelerated animations and strict backface-visibility protection (solving visual artifacts on flip state).
* **Multiple Aesthetic Templates**:
  * **Minimalist Slate**: Crisp borders, soft shadows, and expansive negative space.
  * **Bold Brutalist**: High-contrast, thick offset borders, and solid shadows.
  * **Corporate Elite**: Clean gold-tinted double margins and refined structural grids.

### 2. High-Fidelity Customization Suite
* **Texture & Grid Overlays**: Apply dot grids, coordinate lines, gradient light leaks, or sleek frosted glassmorphism overlays dynamically.
* **Premium Typography Pairings**: Easily toggle between standard Sans (Inter), Serif (Playfair Display), developer-centric Mono (JetBrains Mono), and modern Display (Outfit) fonts.
* **Flexible Brand Identity**: Live color pickers, custom radius adjustments, and QR code visibility toggles.

### 3. Contactless NFC & QR Share Hub
* **NFC Simulation Pipeline**: Simulates Web NFC's `NDEFReader.write` and `NDEFWriter` functionality, letting users simulate "broadcasting" or "writing" their vCard payload to contactless tags.
* **Scan Portal**: Displays a live, automatically generated dynamic QR Code that mirrors client-side profile fields for instant save-to-contacts/vCard scans.

### 4. Smart Tap Telemetry & Real-Time Analytics
* **Reactive Telemetry Engine**: Tracks **Profile Views**, **QR Scans**, and **Social Link Clicks** with beautiful real-time micro-animations.
* **Interactive Feedback loops**: Clicks on the social links or interactions with the 3D preview card automatically dispatch events that dynamically increment stats on the analytics dashboard.

### 5. Onboarding & One-Click Prefill Mode
* **Instant Demoware**: Features a premium onboarding sequence with a **Prefill Demo Info** engine. This injects realistic mock credentials (such as Alex Rivera from Quantum Systems) to let judges and users test the interactive social links, live telemetry feedback, and layouts immediately without manual data input.

---

## 🛠️ Architecture & Technologies Used

### Frontend & Core Engine
* **Vite & React 18**: Ultra-fast module bundling, state management, and declarative component architecture.
* **TypeScript**: Strict compile-time type safety for interface contracts, layout templates, and telemetry events.
* **Tailwind CSS v4**: Advanced CSS variable bindings, modern grid systems, and custom theme overrides.
* **Motion (Framer Motion)**: Fluid, spring-physics-based animations for the card flips, onboarding stages, and hover states.

### Assets & Utilities
* **Lucide React**: Clean, lightweight vector iconography.
* **Google Fonts API**: Dynamic load pairing of premium display fonts (*Outfit*, *Inter*, *Playfair Display*, *JetBrains Mono*).

---

## 📂 Project Structure

```bash
/src
├── components/
│   ├── OnboardingModal.tsx   # Initial wizard with premium One-Click Prefill capability
│   ├── CardPreview.tsx       # Tactile 3D render card engine, texture overlays & flip states
│   ├── CardEditor.tsx        # Responsive control panel for textures, palettes, & details
│   ├── NfcShareHub.tsx       # Contactless broadcast simulator, NFC write status, & QR codes
│   └── AnalyticsPanel.tsx    # Live tracking telemetry, views, and action triggers
├── App.tsx                   # Central Hub coordinating data streams and telemetry actions
├── constants.ts              # System design palettes, avatar presets, and font classes
├── types.ts                  # Layout interfaces and state contracts
└── index.css                 # Custom font imports & Tailwind theme definitions
```

---

## 🚀 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
The server will boot up and bind to `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```
This compiles the client assets into static assets optimized for instant delivery under the `dist/` folder.
