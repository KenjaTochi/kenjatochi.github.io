import { useEffect, useRef, useState } from 'react'
import { assetPath } from './assetPath.js'

export const GIF_DELAY = 2000

const AUTO_PLAY_QUERY = '(hover: none), (pointer: coarse)'

export const useHoverGif = ({ gif, disabled = false, autoPlay = false }) => {
  const [showGif, setShowGif] = useState(false)
  const [gifKey, setGifKey] = useState(0)
  const hoverTimer = useRef(null)
  const autoPlayTimer = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => () => clearTimeout(hoverTimer.current), [])

  useEffect(() => {
    if (
      !autoPlay ||
      !gif ||
      disabled ||
      !containerRef.current ||
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia(AUTO_PLAY_QUERY).matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return
    }

    const clearAutoPlayTimer = () => {
      if (autoPlayTimer.current === null) return
      clearTimeout(autoPlayTimer.current)
      autoPlayTimer.current = null
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (autoPlayTimer.current !== null) return
          autoPlayTimer.current = setTimeout(() => {
            autoPlayTimer.current = null
            setGifKey((key) => key + 1)
            setShowGif(true)
          }, GIF_DELAY)
          return
        }

        clearAutoPlayTimer()
        setShowGif(false)
      },
      { rootMargin: '-49% 0px -49% 0px' },
    )

    observer.observe(containerRef.current)

    return () => {
      clearAutoPlayTimer()
      observer.disconnect()
    }
  }, [autoPlay, disabled, gif])

  const handlePointerEnter = (event) => {
    if (
      event.pointerType === 'touch' ||
      !gif ||
      disabled ||
      hoverTimer.current !== null
    ) {
      return
    }

    hoverTimer.current = setTimeout(() => {
      hoverTimer.current = null
      setGifKey((key) => key + 1)
      setShowGif(true)
    }, GIF_DELAY)
  }

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'touch') return
    if (hoverTimer.current !== null) {
      clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
    setShowGif(false)
  }

  // A fresh query value makes the browser restart the GIF on each hover.
  const gifSrc = gif ? `${assetPath(gif)}?play=${gifKey}` : null

  return {
    containerRef,
    gifKey,
    gifSrc,
    showGif,
    handlePointerEnter,
    handlePointerLeave,
  }
}
