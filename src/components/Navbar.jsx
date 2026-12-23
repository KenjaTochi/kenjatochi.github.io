import { useEffect, useRef, useState } from 'react'
import { GIF_DELAY } from '../utils/useHoverGif.js'
import ThemeToggle from './ThemeToggle.jsx'

const mainNavItems = [
  { page: 'home', path: '', section: 'home', label: 'Home' },
  { page: 'about', path: 'about', section: 'about', label: 'About' },
  { page: 'projects', path: 'projects', section: 'mywork', label: 'Projects' },
  { page: 'contact', path: 'contact', section: 'contact', label: 'Contact' },
]

const secretNavItems = [
  { page: 'home', path: '', label: 'Home' },
  { page: 'quotes', path: 'quotes', label: 'Quotes' },
  { page: 'resume', path: 'resume', label: 'Resume' },
]

const activeUnderline =
  "after:absolute after:left-0 after:top-8 after:h-[0.18rem] after:w-full after:bg-accent after:content-['']"

const activePageClasses = 'button -mx-3 inline-block px-3 py-1.5'

const COMPACT_QUERY = '(max-width: 699px)'

const iconButtonClasses =
  'flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[1.8rem] leading-none text-nav transition-colors duration-300 hover:text-accent'

const Navbar = ({ page = 'home' }) => {
  const isHome = page === 'home'
  const isSecret = page === 'quotes' || page === 'resume'
  const navItems = isSecret ? secretNavItems : mainNavItems
  const brand = isSecret ? "You shouldn't be here!" : 'Welcome!'

  const [activeSection, setActiveSection] = useState('home')
  const [isCompact, setIsCompact] = useState(
    () => window.matchMedia(COMPACT_QUERY).matches,
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)
  const wasMenuOpen = useRef(false)
  const secretHoldTimer = useRef(null)
  const suppressBrandClick = useRef(false)
  const base = import.meta.env.BASE_URL

  const getHref = (item) => {
    if (item.page === 'home' && isHome) return '#top'
    return `${base}${item.path}`
  }

  const isActivePage = (item) => !isHome && item.page === page

  const getLinkClasses = (item) => {
    if (isActivePage(item)) return activePageClasses

    const isActiveSection = isHome && item.section === activeSection
    return `relative text-nav transition-all duration-300 ease-[ease] hover:text-accent ${
      isActiveSection ? `active ${activeUnderline}` : ''
    }`
  }

  useEffect(() => () => clearTimeout(secretHoldTimer.current), [])

  const clearSecretHold = () => {
    if (secretHoldTimer.current === null) return
    clearTimeout(secretHoldTimer.current)
    secretHoldTimer.current = null
  }

  const startSecretHold = (event) => {
    if (isSecret || (event.pointerType === 'mouse' && event.button !== 0)) {
      return
    }

    suppressBrandClick.current = false
    if (secretHoldTimer.current !== null) return

    secretHoldTimer.current = setTimeout(() => {
      secretHoldTimer.current = null
      suppressBrandClick.current = true
      window.location.assign(`${base}quotes`)
    }, GIF_DELAY)
  }

  const handleBrandClick = (event) => {
    if (!suppressBrandClick.current) return
    event.preventDefault()
    suppressBrandClick.current = false
  }

  const brandHoldProps = isSecret
    ? {}
    : {
        onPointerDown: startSecretHold,
        onPointerUp: clearSecretHold,
        onPointerLeave: clearSecretHold,
        onPointerCancel: clearSecretHold,
        onBlur: clearSecretHold,
        onClick: handleBrandClick,
        onContextMenu: (event) => event.preventDefault(),
      }

  useEffect(() => {
    const mediaQuery = window.matchMedia(COMPACT_QUERY)
    const handleChange = () => {
      const compact = mediaQuery.matches
      setIsCompact(compact)
      if (!compact) setMenuOpen(false)
    }
    const add = (query) =>
      query.addEventListener
        ? query.addEventListener('change', handleChange)
        : query.addListener(handleChange)
    const remove = (query) =>
      query.removeEventListener
        ? query.removeEventListener('change', handleChange)
        : query.removeListener(handleChange)

    add(mediaQuery)
    return () => remove(mediaQuery)
  }, [])

  useEffect(() => {
    if (!menuOpen || !isCompact) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen, isCompact])

  useEffect(() => {
    if (menuOpen && isCompact) {
      closeButtonRef.current?.focus()
    } else if (wasMenuOpen.current) {
      menuButtonRef.current?.focus()
    }
    wasMenuOpen.current = menuOpen && isCompact
  }, [menuOpen, isCompact])

  useEffect(() => {
    if (!isHome) return

    // Full-page navigations can arrive with a hash before React renders the
    // sections; scroll once they exist.
    const hash = window.location.hash.slice(1)
    if (hash) document.getElementById(hash)?.scrollIntoView()

    const sections = Array.from(document.querySelectorAll('section'))
    if (!sections.length) return

    // Use the home section's offset as the trigger line near the top of the
    // viewport so short or overlapping sections still activate consistently.
    const triggerOffset = sections[0].offsetTop

    const handleScroll = () => {
      // Tall viewports may not be able to scroll the last section up to the
      // trigger line, so highlight it whenever the page reaches the bottom.
      const isAtBottom =
        window.scrollY > 0 &&
        Math.ceil(window.scrollY + window.innerHeight) >=
          document.documentElement.scrollHeight

      if (isAtBottom) {
        setActiveSection(sections[sections.length - 1].id)
        return
      }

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
    <>
      <header
        inert={menuOpen && isCompact ? true : undefined}
        className="fixed left-0 top-0 z-100 w-full bg-card shadow-[0_5px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_5px_20px_rgba(0,0,0,0.35)]"
      >
        <nav
          className={`mx-auto h-12 w-full max-w-5xl items-center px-4 font-semibold md:max-w-275 ${
            isCompact
              ? 'grid grid-cols-[1fr_auto_1fr]'
              : 'flex justify-between gap-x-8'
          }`}
        >
          {isCompact ? (
            <>
              <a
                href={base}
                {...brandHoldProps}
                className={`select-none justify-self-start text-secondary [-webkit-touch-callout:none] ${
                  isSecret
                    ? 'text-[clamp(0.65rem,3.2vw,0.938rem)]'
                    : ''
                }`}
              >
                {brand}
              </a>
              <div className="flex justify-center">
                {!menuOpen && <ThemeToggle />}
              </div>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={`${iconButtonClasses} justify-self-end`}
              >
                <i className="bx bx-menu" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <a
                href={base}
                {...brandHoldProps}
                className="select-none text-secondary [-webkit-touch-callout:none]"
              >
                {brand}
              </a>

              <div id="nav-menu">
                <ul className="flex items-center">
                  {navItems.map((item) => (
                    <li key={item.page} className="mb-0 ml-12">
                      <a
                        href={getHref(item)}
                        aria-current={
                          isActivePage(item) ? 'page' : undefined
                        }
                        className={getLinkClasses(item)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li className="mb-0 ml-12 flex items-center">
                    <ThemeToggle />
                  </li>
                </ul>
              </div>
            </>
          )}
        </nav>
      </header>

      {isCompact && menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-200 flex flex-col overscroll-contain bg-card font-semibold"
        >
          <div className="mx-auto grid h-12 w-full max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-4 font-semibold md:max-w-275">
            <div className="col-start-2 flex justify-center">
              <ThemeToggle />
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className={`${iconButtonClasses} col-start-3 justify-self-end`}
            >
              <i className="bx bx-x" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 text-center"
          >
            <div className="my-auto flex flex-col items-center gap-8 py-6">
              <a
                href={base}
                onClick={() => setMenuOpen(false)}
                className="text-[1.5rem] font-bold text-accent transition-colors duration-300 hover:text-secondary"
              >
                Ethan H.R. Cox
              </a>

              <ul className="flex flex-col items-center gap-10 text-[1.25rem]">
                {navItems.map((item) => (
                  <li key={item.page}>
                    <a
                      href={getHref(item)}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActivePage(item) ? 'page' : undefined}
                      className={getLinkClasses(item)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}

export default Navbar
