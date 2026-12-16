# rauljimenez.dev — Quiet Monograph Portfolio

Minimal personal portfolio for **Raul Jimenez** built with semantic HTML, CSS custom properties, and lightweight vanilla JavaScript—zero build step, instant load, and native Light/Dark theming.

## Features
- **Above-the-fold calm**: Concise Overview landing view with instant switching to **Experience** and **Projects** (`#experience`, `#projects` hash-linkable).
- **Adaptive Light & Dark mode**: Respects `prefers-color-scheme`, persists user selection in `localStorage`, and initializes before first paint to prevent theme flash.
- **Accessible & keyboard-friendly**: ARIA `tablist`/`tabpanel` semantics, arrow-key tab navigation, `prefers-reduced-motion` support, and a clean print stylesheet (`Cmd+P` prints all sections).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

Since this site is pure static files (`index.html`, `styles.css`, `app.js`, `favicon.svg`), deploy directly to **GitHub Pages**, **Cloudflare Pages**, **Vercel**, or **Netlify** with no build command required.
