import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const App = () => (
  <>
    <Navbar />

    <main className="mx-auto my-20 max-w-[1100px] rounded-[20px] bg-card px-[60px] py-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] mobile:mx-[10px] mobile:my-[70px] mobile:px-5 mobile:py-[25px]">
      <Home />
      <About />
      <Projects />
      <Contact />
    </main>

    <Footer />
  </>
)

export default App
