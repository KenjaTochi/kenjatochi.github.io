import { versions } from '../data/versions.js'

const currentVersion = versions[0].version

const Footer = () => (
  <footer className="mt-auto bg-footer py-8 text-center font-semibold text-white">
    <p>GitHub Pages</p>
    <p>© 2025-2026 All rights reserved</p>
    <p className="mt-1 text-[0.78rem] font-medium text-white/85">
      <a
        href={`${import.meta.env.BASE_URL}versions`}
        className="underline-offset-2 hover:underline"
      >
        Site v{currentVersion}
      </a>
    </p>
  </footer>
)

export default Footer
