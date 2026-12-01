# Citra Anugerah — React website

A responsive editorial-style website built with React + Vite, deployed to GitHub Pages at
`https://ptpariury03.github.io/citraanugerah/`.

## Folder structure (must look exactly like this at the repo root)

```
.github/workflows/deploy.yml
public/images/            <- your 5 project photos (kamar-anak.jpg, living-room.jpg, main-bedroom.jpg, kitchen.jpg, bathroom.jpg)
src/main.jsx
src/styles.css
.gitignore
index.html
package.json
package-lock.json
vite.config.js
README.md
```

File names are case-sensitive on GitHub Pages: `Kitchen.JPG` will NOT load if the code asks for `kitchen.jpg`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173/citraanugerah/ (the `/citraanugerah/` part is required because of `base` in `vite.config.js`).

Production build check: `npm run build`

## Deploy to GitHub Pages

1. Upload everything in this folder to the root of the `citraanugerah` repository (including the hidden `.github` and `.gitignore`), and commit to `main`.
2. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Open the **Actions** tab and wait for "Deploy React site to GitHub Pages" to turn green.
4. Visit `https://ptpariury03.github.io/citraanugerah/`.

If you change the repository name or use a custom domain, update `base` in `vite.config.js`.

## Updating content

- Project titles and image paths: the `projects` array at the top of `src/main.jsx`.
- Studio copy, services, process steps, email and location: components in the same file.
- Replace the placeholder email `hello@citraanugerah.co.id` with a real, working address before publishing.
