import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'

const navItems = [
  { href: '#top', section: 'home', label: 'Home' },
  { href: '#about', section: 'about', label: 'About' },
  { href: '#mywork', section: 'mywork', label: 'Projects' },
  { href: '#contact', section: 'contact', label: 'Contact' },
]

const activeUnderline =
  "after:absolute after:left-0 after:top-8 after:h-[0.18rem] after:w-full after:bg-accent after:content-['']"

const Navbar = ({ isHome = true }) => {
  const [activeSection, setActiveSection] = useState('home')
  const base = import.meta.env.BASE_URL

  useEffect(() => {
    if (!isHome) return

    // Full-page navigations from other routes (404, /quotes) arrive with a
    // hash before React renders the sections; scroll once they exist.
    const hash = window.location.hash.slice(1)
    if (hash) document.getElementById(hash)?.scrollIntoView()

    const sections = Array.from(document.querySelectorAll('section'))
    if (!sections.length) return

    // Use the home section's offset as the trigger line near the top of the
    // viewport so short or overlapping sections still activate consistently.
    const triggerOffset = sections[0].offsetTop

    const handleScroll = () => {
      const scrollPosition = window.scrollY + triggerOffset
      let current = sections[0].id

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
          current = section.id
        }
      })

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [isHome])

  return (
    <header className="fixed left-0 top-0 z-100 w-full bg-card shadow-[0_5px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_5px_20px_rgba(0,0,0,0.35)]">
      <nav className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between gap-x-8 px-4 font-semibold mobile:h-auto mobile:flex-col mobile:px-0 mobile:py-2.5 md:max-w-275">
        <a href={base} className="text-secondary">
          Welcome!
        </a>

        <div className="mobile:w-full" id="nav-menu">
          <ul className="flex mobile:flex-wrap mobile:justify-center mobile:gap-6">
            {navItems.map((item) => {
              const isActive = isHome && item.section === activeSection

              return (
                <li key={item.href} className="mb-0 ml-12 max-md:ml-0">
                  <a
                    href={isHome ? item.href : `${base}${item.href}`}
                    className={`relative text-nav transition-all duration-300 ease-[ease] hover:text-accent ${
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
