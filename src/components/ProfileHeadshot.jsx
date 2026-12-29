import { useEffect, useRef, useState } from 'react'
import { assetPath } from '../utils/assetPath.js'

const QR_HOLD_DELAY = 4000

const ProfileHeadshot = ({
  sizeClasses = 'h-60 w-60 mobile:h-50 mobile:w-50',
  frameClasses = '',
  imageClasses = '',
}) => {
  const [isHovered, setIsHovered] = useState(false)
  const [showQr, setShowQr] = useState(false)
  const [isPinned, setIsPinned] = useState(false)
  const holdTimer = useRef(null)
  const suppressClick = useRef(false)

  useEffect(() => () => clearTimeout(holdTimer.current), [])

  const clearHoldTimer = () => {
    if (holdTimer.current === null) return
    clearTimeout(holdTimer.current)
    holdTimer.current = null
  }

  const startHold = (pinWhenShown = false) => {
    if (holdTimer.current !== null) return
    holdTimer.current = setTimeout(() => {
      holdTimer.current = null
      if (pinWhenShown) {
        suppressClick.current = true
        setIsPinned(true)
      }
      setShowQr(true)
    }, QR_HOLD_DELAY)
  }

  const reset = () => {
    clearHoldTimer()
    setShowQr(false)
    setIsPinned(false)
  }

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'touch') return
    setIsHovered(true)
    if (isPinned) return
    startHold()
  }

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'touch') return
    setIsHovered(false)
    if (isPinned) return
    reset()
  }

  const handlePointerDown = (event) => {
    suppressClick.current = false
    if (event.pointerType === 'mouse' || showQr) return
    startHold(true)
  }

  const handlePointerUp = (event) => {
    if (event.pointerType === 'mouse' || showQr || suppressClick.current) {
      return
    }
    reset()
  }

  const handlePointerCancel = (event) => {
    if (event.pointerType === 'mouse' || showQr) return
    reset()
  }

  const handleClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    if (isPinned) {
      reset()
      return
    }
    clearHoldTimer()
    setIsPinned(true)
    setShowQr(true)
  }

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    handleClick()
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Toggle profile QR code"
      aria-pressed={showQr}
      className={`headshot relative z-1 cursor-pointer ${sizeClasses} shrink-0 perspective-[1000px] transition-transform duration-300 ease-[ease] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
        isHovered ? 'scale-[1.15]' : ''
      } ${frameClasses}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onContextMenu={(event) => event.preventDefault()}
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 ease-[ease] transform-3d ${
          showQr ? 'transform-[rotateY(180deg)]' : ''
        }`}
      >
        <picture className="absolute inset-0 block h-full w-full rounded-full backface-hidden">
          <source
            srcSet={assetPath('images/portfolio.avif')}
            type="image/avif"
          />
          <img
            src={assetPath('images/portfolio.webp')}
            alt="Ethan Cox"
            aria-hidden={showQr ? 'true' : undefined}
            draggable={false}
            className={`h-full w-full rounded-full object-cover ${imageClasses}`}
          />
        </picture>

        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_10px_25px_rgba(0,0,0,0.12)] backface-hidden transform-[rotateY(180deg)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
          aria-hidden={showQr ? undefined : 'true'}
        >
          <img
            src={assetPath('images/site-qr.svg')}
            alt="QR code linking to https://kenjatochi.github.io/"
            draggable={false}
            className="h-[70%] w-[70%] object-contain"
          />
        </div>
      </div>

      {!showQr && (
        <div
          className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-full bg-black/35 transition-opacity duration-200 focus-within:opacity-100 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <a
            href={assetPath('Ethan-HR-Cox-Resume.pdf')}
            download="Ethan-HR-Cox-Resume.pdf"
            type="application/pdf"
            aria-label="Download resume (PDF)"
            onClick={(event) => event.stopPropagation()}
            onPointerDown={(event) => event.stopPropagation()}
            className={`flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-[0.8rem] font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-secondary focus-visible:pointer-events-auto focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isHovered
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-1 opacity-0'
            }`}
          >
            <i
              className="bx bx-download text-[1rem] leading-none"
              aria-hidden="true"
            />
            Resume
          </a>
        </div>
      )}
    </div>
  )
}

export default ProfileHeadshot
