import { useEffect, useRef, useState } from 'react'
import { assetPath } from '../utils/assetPath.js'

const HOLD_DURATION = 5000

const ProfileHeadshot = ({
  sizeClasses = 'h-60 w-60',
  frameClasses = '',
  imageClasses = '',
}) => {
  const [isActive, setIsActive] = useState(false)
  const [showQr, setShowQr] = useState(false)
  const holdTimer = useRef(null)

  useEffect(() => () => clearTimeout(holdTimer.current), [])

  const clearHoldTimer = () => {
    if (holdTimer.current === null) return
    clearTimeout(holdTimer.current)
    holdTimer.current = null
  }

  const startHold = () => {
    if (holdTimer.current !== null) return
    setIsActive(true)
    holdTimer.current = setTimeout(() => {
      holdTimer.current = null
      setShowQr(true)
    }, HOLD_DURATION)
  }

  const reset = () => {
    clearHoldTimer()
    setIsActive(false)
    setShowQr(false)
  }

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'touch') return
    startHold()
  }

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'touch') return
    reset()
  }

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse') return
    if (showQr) {
      reset()
      return
    }
    startHold()
  }

  const handlePointerUp = (event) => {
    if (event.pointerType === 'mouse' || showQr) return
    reset()
  }

  const handlePointerCancel = (event) => {
    if (event.pointerType === 'mouse' || showQr) return
    reset()
  }

  return (
    <div
      className={`headshot relative z-1 ${sizeClasses} shrink-0 [perspective:1000px] transition-transform duration-300 ease-[ease] ${
        isActive ? 'scale-[1.15]' : ''
      } ${frameClasses}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onContextMenu={(event) => event.preventDefault()}
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 ease-[ease] [transform-style:preserve-3d] ${
          showQr ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        <picture
          className="absolute inset-0 block h-full w-full rounded-full [backface-visibility:hidden]"
          aria-hidden={showQr ? 'true' : undefined}
        >
          <source
            srcSet={assetPath('images/portfolio.avif')}
            type="image/avif"
          />
          <img
            src={assetPath('images/portfolio.webp')}
            alt="Ethan Cox"
            draggable={false}
            className={`h-full w-full rounded-full object-cover ${imageClasses}`}
          />
        </picture>

        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-[0_10px_25px_rgba(0,0,0,0.12)] [backface-visibility:hidden] [transform:rotateY(180deg)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
          aria-hidden={showQr ? undefined : 'true'}
        >
          <img
            src={assetPath('images/site-qr.svg')}
            alt="QR code linking to https://kenjatochi.github.io/"
            draggable={false}
            className="h-full w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  )
}

export default ProfileHeadshot
