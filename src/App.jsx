import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import NotFound from './components/NotFound.jsx'
import Footer from './components/Footer.jsx'

const isHomePage = () => {
  const { pathname } = window.location
  const base = import.meta.env.BASE_URL
  return pathname === base || pathname === `${base}index.html`
}

const App = () => {
  const isHome = isHomePage()

  return (
    <>
      <Navbar isHome={isHome} />

      <main className="mx-auto my-20 max-w-275 rounded-[20px] bg-card px-15 py-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] mobile:mx-2.5 mobile:my-17.5 mobile:px-5 mobile:py-6.25">
        {isHome ? (
          <>
            <Home />
            <About />
            <Projects />
            <Contact />
          </>
        ) : (
          <NotFound />
        )}
      </main>

      <Footer />
    </>
  )
}

export default App
