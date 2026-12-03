# QuickShine Mobile Detailing

A modern, responsive, high-converting landing page built for a mobile automotive detailing business. Designed to communicate premium service offerings, transparent package pricing in Nigerian Naira (₦), and customer convenience while driving quotation inquiries and direct bookings.

---

## 🌟 Live Demo

_Deployed on Vercel:_ **[https://quickshine-mobile-detailing-vide9.vercel.app](https://quickshine-mobile-detailing-vide9.vercel.app)**

---

## 📸 Overview

QuickShine Mobile Detailing brings professional vehicle restoration directly to customers' driveways or workplaces across the Lagos Metro Area.

This project demonstrates core front-end software engineering competence using **semantic HTML5**, modern **responsive CSS3**, and **vanilla JavaScript** without relying on frameworks or external UI libraries.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic landmark architecture (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), accessible form controls, and ARIA attributes.
- **CSS3:** Custom properties (CSS variables), Flexbox, CSS Grid, mobile-first responsive media queries, landscape overflow safeguards, and smooth transitions.
- **JavaScript (ES6+):** Pure vanilla JavaScript (DOM manipulation, asynchronous timers, form validation, device detection, and web storage).
- **Deployment & Hosting:** Vercel (CI/CD connected to GitHub).

---

## 🚀 Key Features

### 1. Responsive Navigation & Page Transition System

- Fully accessible mobile drawer navigation with focus restoration, `Escape` key handling, and landscape-mode scrolling.
- Sticky header for continuous conversion access while scrolling.
- Timed active-link indicator that underlines the current navigation section and automatically fades after 5 seconds of navigation inactivity.
- Global in-page anchor synchronization: clicking any in-page button (e.g., "Explore Our Services") synchronizes and highlights the corresponding header navigation item.

### 2. Interactive Lead-Generation Quotation Form

- Comprehensive client-side form validation using the boolean flag pattern.
- Real-time inline error clearing on keystrokes (`input` and `change` event listeners) to reward the user immediately upon typing valid data.
- Accessible error announcements and instant visual error states.
- Client-side confirmation feedback upon valid submission.

### 3. Form Draft Auto-Save (Persistence)

- Utilizes the **Web Storage API (`localStorage`)** with event bubbling to automatically persist form draft data as the user types.
- Restores in-progress quotation requests upon page reload or accidental tab closure.
- Automatically purges saved draft data from storage upon successful submission.

### 4. Accessible FAQ Accordion

- Expandable/collapsible FAQ items built with accessible `<button>` triggers.
- Dynamic `aria-expanded` synchronization and icon rotation transforms.
- Supports independent item toggling.

### 5. Multi-Channel Contact & Smart Device Integration

- **Direct Phone Dialing:** One-tap dialing for phone calls (`tel:+234...`).
- **Instant WhatsApp Booking:** Direct WhatsApp chat integration (`wa.me`) with a pre-filled service inquiry message.
- **Smart Cross-Device Email Handler:** Custom device detection via `navigator.userAgent`:
  - On **Mobile & Tablets**: triggers native mail apps (Gmail, Apple Mail).
  - On **Laptops & Desktops**: automatically launches Gmail Web Compose in a new browser tab to prevent silent Windows OS `mailto:` failures.

### 6. Multi-Channel Lead Pipeline & Security

- **Asynchronous Cloud Submission:** Posts form payloads via `fetch()` to a private Google Apps Script Web App, automatically logging inquiries to a Google Sheet and dispatching instant email notifications to the business.
- **Cybersecurity Defenses:** Implements an invisible Honeypot trap to silently drop automated spam bots, and formula-injection sanitization to neutralize malicious spreadsheet characters (`=`, `+`, `-`, `@`).
- **Dynamic WhatsApp Handoff:** Post-submission screen generates an instant, pre-formatted WhatsApp chat link containing the customer's full quotation summary for one-tap booking confirmation.
- **Data Integrity & Normalization:** Strict Nigerian mobile prefix validation (`080`, `081`, `090`, `070`, `091`, `+234`) and automatic Name Title-Casing (e.g., auto-formatting `victor akande` into `Victor Akande`).

---

## 📁 Project Structure

```text
23-quickshine-mobile-detailing/
│
├── assets/
│   ├── brand/          # SVG logo packages
│   └── images/         # Optimized vehicle detailing photography
│
├── index.html          # Semantic HTML5 document
├── style.css           # Global design system, layout, and responsive rules
├── script.js           # Vanilla JavaScript application logic
├── README.md           # Documentation
└── .gitignore
```
