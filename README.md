# kenjatochi.github.io

My personal portfolio website, built with React, Vite, and Tailwind CSS.

## Development

Requires Node.js 22.12+.

```bash
npm install
npm run dev      # start the local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Project structure

- `src/components/` – React components for pages and sections (Home, About, Projects, Contact, Resume, Quotes, Footer)
- `src/data/projects.js` – project cards and detail pages (`featured: true` shows on the home page)
- `src/index.css` – Tailwind import, theme tokens, and base styles
- `public/` – static assets copied as-is into the build (`images/`, Google site verification file)
- `.github/workflows/deploy.yml` – GitHub Actions workflow that builds and deploys to GitHub Pages

## Routes

- `/` – home page with the scrollable Home, About, Projects, and Contact sections
- `/about`, `/projects`, `/contact` – standalone pages
- `/projects/<slug>` – per-project pages generated from `src/data/projects.js` (for example, `/projects/portfolio-website`)
- `/quotes`, `/resume` – unlinked pages that use the alternate navbar
- Any other path shows the custom 404 page

## Deployment (GitHub Pages)

This repository is a GitHub Pages user site served at `https://kenjatochi.github.io/`, so Vite's default base path `/` works as-is.

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually from the Actions tab).

The workflow installs dependencies with `npm ci`, runs `npm run build`, creates `404.html` and per-route `index.html` fallbacks, and deploys `dist/` to GitHub Pages.
