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

- `src/components/` – React components for pages and sections (Home, About, Projects, Contact, Resume, Quotes, Versions, Footer)
- `src/data/projects.js` – project cards and detail pages (`featured: true` shows on the home page)
- `src/data/versions.js` – release history shown on the Versions page and linked from the footer
- `src/index.css` – Tailwind import, theme tokens, and base styles
- `public/` – static assets copied as-is into the build (`images/`, Google site verification file)
- `.github/workflows/deploy.yml` – GitHub Actions workflow that builds and deploys to GitHub Pages

## Routes

- `/` – home page with the scrollable Home, About, Projects, and Contact sections
- `/about`, `/projects`, `/contact` – standalone pages
- `/projects/<slug>` – per-project pages generated from `src/data/projects.js` (for example, `/projects/portfolio-website`)
- `/quotes`, `/resume` – unlinked pages that use the alternate navbar
- `/versions` – release history linked from the footer
- Any other path shows a custom 404 page

## Versioning

The site uses semantic versioning (`MAJOR.MINOR.PATCH`). The current version lives in `package.json` and is also shown in the footer; past releases are listed in `src/data/versions.js` and tagged in git.

To cut a new release:

1. Add an entry to `src/data/versions.js`.
2. Update `version` in `package.json` and `package-lock.json` (for example, `npm version minor --no-git-tag-version`).
3. Commit the changes, then tag the commit: `git tag -a vX.Y.Z -m "vX.Y.Z"`.
4. Push the commit and tag: `git push && git push --tags`.

## Deployment (GitHub Pages)

This repository is a GitHub Pages user site served at `https://kenjatochi.github.io/`, so Vite's default base path `/` works as-is.

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually from the Actions tab).

The workflow installs dependencies with `npm ci`, runs `npm run build`, creates `404.html` and per-route `index.html` fallbacks, and deploys `dist/` to GitHub Pages.
