# SimpleShop — HTML & CSS Online Store

This is a minimal, static online shopping front-end built with only HTML and CSS. It is intended as a visual demo / starter template.

Files added:

- `index.html` — main page with header, hero, product grid, filters, and footer
- `styles.css` — styles and responsive layout

How to view locally

1. Open `index.html` directly in your browser (double-click or `Open File`).

OR

2. Serve with a simple HTTP server (recommended for proper font loading). From PowerShell in the project folder run:

```powershell
# If you have Python 3 installed
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

Notes and next steps

- This is a static demo now enhanced with JavaScript cart functionality (see below).

Client-side features added:

- Add to Cart buttons on product cards.
- Persistent cart stored in `localStorage` (keeps items between reloads).
- Cart drawer (open with the `Cart` button in the header) with quantity controls and remove buttons.
- Checkout button is a demo placeholder (alerts total).

How to test locally

1. Open `index.html` directly in your browser.
2. Or serve via a local HTTP server (recommended):

```powershell
cd 'c:\online shopping'
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

If you want next

- Replace placeholder images with real product images and add product detail pages.
- Implement a real checkout flow or integrate with a payment provider.
- Add user accounts and server-side persistence.

