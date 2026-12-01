# SHIGAGO — High Fashion Atelier & Global Store

> Luxury fashion e-commerce landing page crafted with HTML, CSS and vanilla JavaScript.
> Designed and tailored in New Delhi for a global clientele.

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20Site-E60023?style=for-the-badge&logo=githubpages&logoColor=white)](https://pushkardwivedi730-hub.github.io/shigago/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 🌐 Live Demo

**Website:** https://pushkardwivedi730-hub.github.io/shigago/

**Repository:** https://github.com/pushkardwivedi730-hub/shigago

---

## 📖 About the Project

**SHIGAGO** is a responsive luxury fashion storefront concept built as a pure front-end
project. The design pairs an obsidian-black palette with imperial-red accents, the signature
**S-Dragon monogram**, elegant serif typography and smooth modern interactions.

The page presents the **Spring / Summer 2026 "S-Dragon Capsule"** collection with curated
categories, featured products, the atelier's heritage story and the brand's New Delhi flagship
store. It is a showcase/demo storefront — there is no backend, database or payment gateway.

---

## ✨ Features

- **Responsive layout** — optimised for mobile, tablet and desktop screens
- **Auto-playing hero slider** — fade transitions powered by Swiper.js
- **Light / dark theme toggle** — instant theme switching
- **Search overlay** — global search UI with popular search suggestions
- **Slide-out shopping bag** — item counter, subtotal and "added to bag" toast
- **Wishlist indicators** — wishlist icons with item badges
- **Curated collections** — women's couture, men's tailoring, leather & silk
- **Product showcase** — hover image swap, ratings, pricing and limited-edition tags
- **Limited-drop countdown** — drop timer display in the New Arrivals section
- **Scroll-reveal animations** — powered by AOS
- **Brand heritage section** — the S-Dragon legacy and atelier craftsmanship
- **Flagship store section** — Delhi address, embedded Google Map and WhatsApp concierge link
- **Announcement bar** — currency and language selectors (UI only)
- **Custom branding** — hand-coded S-Dragon SVG logo and favicon

---

## 🛠️ Tech Stack

| Technology | Usage |
| --- | --- |
| **HTML5** | Semantic page structure and content |
| **CSS3** | Custom properties, Flexbox, Grid, responsive design, animations |
| **JavaScript (ES6)** | DOM interaction, theme toggle, cart, search and navigation |
| **Swiper 10** | Hero slider |
| **AOS** | Scroll-reveal animations |
| **Font Awesome 6.4** | Icons |
| **Google Fonts** | Cinzel (headings) and Plus Jakarta Sans (body) |
| **GitHub Pages** | Live hosting and deployment |

---

## 📁 Project Structure

```text
shigago/
├── index.html      # Complete page markup
├── style.css       # Full styling, theme and responsive rules
├── script.js       # Interactivity and UI behaviour
├── .gitignore      # Files/folders excluded from Git
└── README.md       # Project documentation
```

---

## 📄 File Overview

| File | Description |
| --- | --- |
| `index.html` | The complete single-page storefront: announcement bar, navigation, search overlay, hero slider, curated collections, new arrivals, brand heritage, flagship store, shopping bag drawer and footer. External libraries (Swiper, AOS, Font Awesome, Google Fonts) are loaded via CDN. |
| `style.css` | The full design system: brand colour variables, dark/light theme tokens, typography, layout grids, product cards, drawers, overlays, animations and responsive breakpoints. |
| `script.js` | All front-end behaviour: initialises AOS and Swiper, handles the theme toggle, opens/closes the cart drawer and search overlay, toggles the mobile menu, and updates the cart counter with a toast notification. |
| `.gitignore` | Keeps dependencies, environment files, build output, logs, editor settings and OS junk files out of the repository. |
| `README.md` | This documentation file. |

---

## 🚀 Run Locally

No build tools or dependencies are required.

```bash
# 1. Clone the repository
git clone https://github.com/pushkardwivedi730-hub/shigago.git

# 2. Enter the project folder
cd shigago
```

Then simply open `index.html` in a browser.

**Optional (recommended):** open the folder in VS Code and use the **Live Server** extension
for auto-reload while editing.

---

## 🌍 Deployment

The site is deployed with **GitHub Pages** from the `main` branch:

1. Push the latest code to `main`.
2. GitHub Pages rebuilds automatically (usually within a minute).
3. Live URL: **https://pushkardwivedi730-hub.github.io/shigago/**

To change the hosting settings: **Repository → Settings → Pages**.

---

## 🎨 Customisation

| What to change | Where |
| --- | --- |
| Brand colours, fonts, spacing | CSS variables in `:root` and `[data-theme="light"]` inside `style.css` |
| Page sections and text | `index.html` |
| Products, prices and images | Product cards inside `#new-arrivals` in `index.html` |
| Cart, search, theme and navigation logic | `script.js` |
| Store address, phone and map | `#store-visit` section in `index.html` |

---

## ⚠️ Notes

- This is a **front-end demo**. Cart, wishlist, search, currency and language selectors are
  interactive UI elements only; no orders are processed and no data is stored.
- Product photography is loaded from **Unsplash**, and libraries/fonts are loaded from CDNs,
  so an internet connection is required for the complete experience.
- The project uses no frameworks, package manager or build step.

---

## 👤 Author

**Pushkar Dwivedi**

- GitHub: [@pushkardwivedi730-hub](https://github.com/pushkardwivedi730-hub)
- Project: [shigago](https://github.com/pushkardwivedi730-hub/shigago)
- Live Site: [pushkardwivedi730-hub.github.io/shigago](https://pushkardwivedi730-hub.github.io/shigago/)

---

## 📜 License

© 2026 SHIGAGO Luxury Fashion Ltd. All rights reserved.

This project and its brand assets are shared for portfolio and demonstration purposes.
Please do not reuse the SHIGAGO name, logo or branding without permission.
