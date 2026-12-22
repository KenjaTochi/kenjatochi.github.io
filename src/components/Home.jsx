import { useEffect, useState } from 'react'
import ProfileHeadshot from './ProfileHeadshot.jsx'

const NAME = 'Ethan H.R. Cox'
const SUBTITLE = 'Professional Portfolio'
const TYPE_INTERVAL = 75
const NEW_LINE_DELAY = 350
const TOTAL_CHARACTERS = NAME.length + SUBTITLE.length

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const TerminalHeading = () => {
  const [visibleCharacters, setVisibleCharacters] = useState(() =>
    prefersReducedMotion() ? TOTAL_CHARACTERS : 0,
  )

  useEffect(() => {
    if (visibleCharacters >= TOTAL_CHARACTERS) return

    const isNewLine = visibleCharacters === NAME.length
    const timeout = setTimeout(
      () => setVisibleCharacters((count) => count + 1),
      isNewLine ? NEW_LINE_DELAY : TYPE_INTERVAL,
    )
    return () => clearTimeout(timeout)
  }, [visibleCharacters])

  const name = NAME.slice(0, Math.min(visibleCharacters, NAME.length))
  const subtitle = SUBTITLE.slice(
    0,
    Math.max(visibleCharacters - NAME.length, 0),
  )
  const showSecondLine = visibleCharacters >= NAME.length

  return (
    <h1 className="mb-4 text-[2rem] font-bold text-ink md:text-[3.5rem]">
      <span className="sr-only">
        {NAME} {SUBTITLE}
      </span>
      <span aria-hidden="true" className="grid grid-cols-1">
        <span className="invisible col-start-1 row-start-1">
          {NAME}
          <br />
          <span className="text-accent">{SUBTITLE}</span>
        </span>
        <span className="col-start-1 row-start-1">
          {name}
          {showSecondLine && (
            <>
              <br />
              <span className="text-accent">{subtitle}</span>
            </>
          )}
          <span className="terminal-cursor ml-1 inline-block h-[0.85em] w-[0.1em] translate-y-[0.12em] bg-accent" />
        </span>
      </span>
    </h1>
  )
}

const Home = () => (
  <section
    id="home"
    className="flex items-center justify-between gap-16 mobile:flex-col mobile:gap-13 mobile:text-center"
  >
    <div className="flex-1">
      <TerminalHeading />

      <a href="#contact" className="button grow shrink-0 basis-12.5">
        Contact Me
      </a>
    </div>

    <div className="relative flex items-center justify-center before:absolute before:z-0 before:h-70 before:w-70 before:rounded-[50%] before:bg-primary before:content-[''] mobile:before:h-60 mobile:before:w-60">
      <ProfileHeadshot />
    </div>
  </section>
)

export default Home
