import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#mywork', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const activeUnderline =
  "after:absolute after:left-0 after:top-8 after:h-[0.18rem] after:w-full after:bg-accent after:content-['']"

const Navbar = ({ isHome = true }) => {
  const [activeSection, setActiveSection] = useState('home')
  const base = import.meta.env.BASE_URL

  useEffect(() => {
    if (!isHome) return

    const sections = document.querySelectorAll('section')

    const handleScroll = () => {
      let current = ''
      const middle = window.scrollY + window.innerHeight / 2

      sections.forEach((section) => {
        const top = section.offsetTop
        const bottom = top + section.offsetHeight

        if (middle >= top && middle <= bottom) {
          current = section.id
        }
      })

      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  return (
    <header className="fixed left-0 top-0 z-[100] w-full bg-card shadow-[0_5px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_5px_20px_rgba(0,0,0,0.35)]">
      <nav className="mx-auto flex h-12 w-full max-w-[1024px] grid-cols-[100%] items-center justify-between gap-x-8 px-4 font-semibold mobile:h-auto mobile:flex-col mobile:px-0 mobile:py-[10px] md:max-w-[1100px]">
        <a href={isHome ? '#' : base} className="text-secondary">
          Welcome!
        </a>

        <div className="mobile:w-full" id="nav-menu">
          <ul className="flex mobile:flex-wrap mobile:justify-center mobile:gap-6">
            {navItems.map((item) => {
              const isActive = item.href.includes(activeSection)

              return (
                <li key={item.href} className="mb-0 ml-12 max-md:ml-0">
                  <a
                    href={isHome ? item.href : `${base}${item.href}`}
                    className={`nav__link relative text-nav hover:text-accent hover:transition-all hover:duration-300 hover:ease-[ease] ${
                      isActive ? `active ${activeUnderline}` : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
            <li className="mb-0 ml-12 flex items-center max-md:ml-0">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
