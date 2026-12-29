# kenjatochi.github.io

My personal portfolio website, built with React, Vite, and Tailwind CSS.

## Development

Requires Node.js 22.12+.

```bash
npm install
npm run dev          # start the local dev server
npm run build        # production build into dist/
npm run preview      # preview the production build locally
npm run lint         # check code with ESLint
npm run lint:fix     # auto-fix lint issues where possible
npm run format       # format with Prettier
npm run format:check # check formatting without changing files
npm run check        # run lint and a production build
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
3. Commit the changes on a branch and open a pull request. Once `Lint and build` passes, squash-merge it.
4. Tag the merged commit and push the tag: `git tag -a vX.Y.Z -m "vX.Y.Z" && git push origin vX.Y.Z`.

## Code quality and automation

- **ESLint** (`eslint.config.mjs`) checks JavaScript, React hooks, and accessibility rules.
- **Prettier** (`.prettierrc.json`) standardizes formatting.
- **CI** (`.github/workflows/ci.yml`) runs on pull requests and pushes to `main`: `npm ci`, `npm run lint`, and `npm run build`.
- **Dependabot** (`.github/dependabot.yml`) opens weekly grouped pull requests for npm and GitHub Actions updates.
- **Branch protection** on `main` requires the `Lint and build` CI check and blocks force pushes and deletions. Merges are squash-only and merged branches are deleted automatically. To require every change to go through a pull request, enable **Require a pull request before merging** in **Settings → Branches**.

## Deployment (GitHub Pages)

This repository is a GitHub Pages user site served at `https://kenjatochi.github.io/`, so Vite's default base path `/` works as-is.

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually from the Actions tab).

The workflow installs dependencies with `npm ci`, runs `npm run build`, creates `404.html` and per-route `index.html` fallbacks, and deploys `dist/` to GitHub Pages.
