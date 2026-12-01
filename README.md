# Citra Anugerah — Minimal Portfolio

A minimal, image-first React + Vite portfolio for GitHub Pages.

## Before publishing

1. Keep your existing project photos in `public/images/`.
2. The current code expects these filenames:
   - `living-room.jpg`
   - `kitchen.jpg`
   - `main-bedroom.jpg`
   - `kamar-anak.jpg`
   - `bathroom.jpg`
3. Add your logo later as `public/logo.svg`. Until then, the site automatically displays a simple text mark.
4. Update the email link in `src/main.jsx` when you have the correct contact email.
5. Edit project names and filenames in the `projects` array in `src/main.jsx`.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages

The Vite base path is configured for `https://ptpariury03.github.io/citraanugerah/`.
The included GitHub Actions workflow builds and deploys on every push to `main`.
In GitHub repository Settings → Pages, set the build and deployment source to **GitHub Actions**.
