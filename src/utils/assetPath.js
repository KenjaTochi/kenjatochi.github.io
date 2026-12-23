// Resolve public assets from the site base so nested routes and subpath deployments work.
export const assetPath = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
