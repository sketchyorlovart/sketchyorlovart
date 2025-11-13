# SketchyOrlov — Static site

A clean, responsive multi‑page site matching the provided Figma: Home, Portfolio (with filters), Custom Order form (file upload up to 5 images), About, and Contact + FAQ.

## Quick start

- Open `index.html` directly in your browser, or
- Use VS Code's Live Server for hot reload.

## Pages

- `index.html` — Hero, featured works, stats
- `portfolio.html` — Category pills and filterable grid
- `custom-order.html` — Comprehensive commission form
- `about.html` — Bio, specializations, process, stats
- `contact.html` — Contact form, info cards, FAQ

## Tech

- Tailwind via CDN for layout/utility classes
- Minimal custom CSS in `assets/css/styles.css`
- Interactivity in `assets/js/app.js`:
  - Portfolio filters
  - Drag-and-drop file upload (max 5) with chips
  - Lightweight form validation and success toast

## Notes

- Forms are client-only; wire to your backend or a service like Formspree/Netlify when ready.
- Image assets use Unsplash placeholders; replace with your own images under `assets/img/` if needed.
