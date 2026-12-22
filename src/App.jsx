import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import AboutPage from './components/AboutPage.jsx'
import Projects from './components/Projects.jsx'
import ProjectsPage from './components/ProjectsPage.jsx'
import Contact from './components/Contact.jsx'
import ContactPage from './components/ContactPage.jsx'
import Quotes from './components/Quotes.jsx'
import Resume from './components/Resume.jsx'
import NotFound from './components/NotFound.jsx'
import Footer from './components/Footer.jsx'

const pageRoutes = ['about', 'projects', 'contact', 'quotes', 'resume']

const getPage = () => {
  const { pathname } = window.location
  const base = import.meta.env.BASE_URL
  const basePath = base.replace(/\/$/, '')
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'

  if (pathname === base || pathname === `${base}index.html`) return 'home'

  return (
    pageRoutes.find(
      (route) =>
        normalizedPath === `${basePath}/${route}` ||
        pathname === `${base}${route}/index.html`,
    ) ?? 'not-found'
  )
}

const App = () => {
  const page = getPage()
  const isHome = page === 'home'

  return (
    <>
      <Navbar page={page} />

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
        {page === 'contact' && <ContactPage />}
        {page === 'quotes' && <Quotes />}
        {page === 'resume' && <Resume />}
        {page === 'not-found' && <NotFound />}
      </main>

      <Footer />
    </>
  )
}

export default App
