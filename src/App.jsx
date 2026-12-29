import { getProjectBySlug } from './data/projects.js'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import AboutPage from './components/AboutPage.jsx'
import Projects from './components/Projects.jsx'
import ProjectsPage from './components/ProjectsPage.jsx'
import ProjectPage from './components/ProjectPage.jsx'
import Contact from './components/Contact.jsx'
import ContactPage from './components/ContactPage.jsx'
import Quotes from './components/Quotes.jsx'
import Resume from './components/Resume.jsx'
import Versions from './components/Versions.jsx'
import NotFound from './components/NotFound.jsx'
import Footer from './components/Footer.jsx'

const pageRoutes = [
  'about',
  'projects',
  'contact',
  'quotes',
  'resume',
  'versions',
]

const getRoute = () => {
  const { pathname } = window.location
  const base = import.meta.env.BASE_URL
  const basePath = base.replace(/\/$/, '')
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'

  if (pathname === base || pathname === `${base}index.html`) {
    return { page: 'home' }
  }

  const route = pageRoutes.find(
    (route) =>
      normalizedPath === `${basePath}/${route}` ||
      pathname === `${base}${route}/index.html`,
  )
  if (route) return { page: route }

  const projectPath = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '')
  const projectPrefix = `${basePath}/projects/`
  if (projectPath.startsWith(projectPrefix)) {
    const slug = projectPath.slice(projectPrefix.length)
    if (!slug.includes('/') && getProjectBySlug(slug)) {
      return { page: 'project', slug }
    }
  }

  return { page: 'not-found' }
}

const App = () => {
  const { page, slug } = getRoute()
  const isHome = page === 'home'
  const navPage = page === 'project' ? 'projects' : page

  return (
    <>
      <Navbar page={navPage} />

      <main className="mx-auto my-20 w-full max-w-275 rounded-[20px] bg-card px-15 py-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] mobile:mx-2.5 mobile:my-17.5 mobile:w-auto mobile:px-5 mobile:py-6.25">
        {isHome && (
          <>
            <Home />
            <About />
            <Projects />
            <Contact />
          </>
        )}
        {page === 'about' && <AboutPage />}
        {page === 'projects' && <ProjectsPage />}
        {page === 'project' && <ProjectPage key={slug} slug={slug} />}
        {page === 'contact' && <ContactPage />}
        {page === 'quotes' && <Quotes />}
        {page === 'resume' && <Resume />}
        {page === 'versions' && <Versions />}
        {page === 'not-found' && <NotFound />}
      </main>

      <Footer />
    </>
  )
}

export default App
