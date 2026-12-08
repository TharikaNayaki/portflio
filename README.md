# UI/UX & Creative Designer Portfolio

A clean, minimal, light-themed static portfolio built with semantic HTML, CSS custom properties, and vanilla JavaScript. No build tools or dependencies required.

## Files

- `index.html` — Page structure, hero, filterable case studies, process, background, testimonials, contact section, and case study modal.
- `styles.css` — Clean minimal light design tokens, editorial typography, responsive layout, custom UI preview thumbnails, and modal styles.
- `script.js` — Discipline filter tabs, dynamic case study modal with keyboard/previous/next navigation, clipboard email copy, form validation, and scroll reveals.

## Preview Locally

Double-click `index.html` to open it directly in any browser, or serve the folder locally:

```powershell
python -m http.server 8080
```

## Quick Customization

1. **Identity & Bio (`index.html`)**: Replace `Nadia Kapoor`, the monogram `N`, the availability badge, bio paragraphs, experience timeline, and social links.
2. **Case Studies (`index.html` & `script.js`)**: Update the cards under `#work` in `index.html` and their detailed case study entries inside `CASE_STUDIES` in `script.js`.
3. **Palette & Fonts (`styles.css`)**: Adjust `:root` variables (`--bg`, `--ink`, `--accent`, `--border`) at the top of `styles.css`.
4. **Contact Form (`script.js` / `index.html`)**: Wire `#contactForm` to a static form backend such as Formspree or Web3Forms when deploying.
