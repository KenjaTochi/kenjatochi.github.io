import { useEffect, useRef, useState } from 'react'
import { assetPath } from './assetPath.js'

const GIF_DELAY = 2000

export const useHoverGif = ({ gif, disabled = false }) => {
  const [showGif, setShowGif] = useState(false)
  const [gifKey, setGifKey] = useState(0)
  const hoverTimer = useRef(null)

  useEffect(() => () => clearTimeout(hoverTimer.current), [])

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

  return { gifKey, gifSrc, showGif, handlePointerEnter, handlePointerLeave }
}
