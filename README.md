# QuickShine Mobile Detailing

A modern, responsive, high-converting landing page built for a fictional mobile automotive detailing service. Designed to communicate service offerings, package pricing, and customer convenience while driving quotation inquiries.

---

## 🌟 Live Demo

_Deployed on Cloudflare Pages:_ **[Live Website Link Will Go Here]**

---

## 📸 Overview

QuickShine Mobile Detailing brings professional vehicle restoration directly to customers' driveways or workplaces. This project demonstrates core front-end software engineering competence using semantic HTML5, modern responsive CSS3, and vanilla JavaScript without external frameworks or libraries.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic landmark architecture (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), accessible form controls, and ARIA attributes.
- **CSS3:** Custom properties (CSS variables), Flexbox, CSS Grid, mobile-first responsive media queries, and smooth transitions.
- **JavaScript (ES6+):** Pure vanilla JavaScript (DOM manipulation, asynchronous timers, form validation, and web storage).

---

## 🚀 Key Features

### 1. Responsive Navigation & Page Transition System

- Fully accessible mobile drawer navigation with focus restoration and `Escape` key handling.
- Sticky header for uninterrupted conversion access.
- Timed active-link indicator that underlines the current navigation section and automatically fades after 5 seconds of inactivity.
- Global in-page anchor synchronization: clicking any in-page button (e.g., "Explore Our Services") synchronizes and highlights the corresponding header navigation item.

### 2. Interactive Lead-Generation Quotation Form

- Comprehensive client-side form validation with real-time error clearance on keystrokes (`input` and `change` event listeners).
- Custom accessible error messaging and visual error states.
- Client-side confirmation state upon valid submission.

### 3. Form Draft Auto-Save (Persistence)

- Utilizes the **Web Storage API (`localStorage`)** with event bubbling to automatically persist form draft data as the user types.
- Restores in-progress quotation requests upon page reload or accidental tab closure.
- Automatically purges saved draft data upon successful submission.

### 4. Accessible FAQ Accordion

- Expandable/collapsible FAQ items built with accessible `<button>` triggers.
- Dynamic `aria-expanded` synchronization and icon transforms.
- Supports independent item toggling.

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

## 🌟 Live Demo
*Deployed on Vercel:* **[https://your-project-name.vercel.app](https://your-project-name.vercel.app)**
```
