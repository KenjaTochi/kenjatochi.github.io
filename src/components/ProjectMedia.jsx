import { useEffect, useRef, useState } from 'react'
import { assetPath } from '../utils/assetPath.js'

const GIF_DELAY = 2000

const ProjectMedia = ({ project }) => {
  const [showGif, setShowGif] = useState(false)
  const [gifKey, setGifKey] = useState(0)
  const hoverTimer = useRef(null)

  useEffect(() => () => clearTimeout(hoverTimer.current), [])

  const handlePointerEnter = (event) => {
    if (
      event.pointerType === 'touch' ||
      !project.gif ||
      project.video ||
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

  const shadowClasses =
    'shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]'
  const isContained = project.imageFit === 'contain'
  const frameClasses = isContained
    ? 'mx-auto aspect-[3/4] w-full max-w-md'
    : 'aspect-video w-full'
  const imageFitClass = isContained ? 'object-contain' : 'object-cover'

  // A fresh query value makes the browser restart the GIF on each hover.
  const gifSrc = project.gif
    ? `${assetPath(project.gif)}?play=${gifKey}`
    : null

  if (project.video) {
    return (
      <video
        controls
        muted
        playsInline
        poster={project.image ? assetPath(project.image) : undefined}
        className={`aspect-video w-full rounded-2xl object-cover ${shadowClasses}`}
      >
        <source src={assetPath(project.video)} />
      </video>
    )
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-field ${frameClasses} ${shadowClasses}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {project.image ? (
        <picture className="contents">
          {project.imageAvif && (
            <source srcSet={assetPath(project.imageAvif)} type="image/avif" />
          )}
          <img
            src={assetPath(project.image)}
            alt={project.alt ?? project.title}
            className={`h-full w-full ${imageFitClass}`}
          />
        </picture>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-[2.5rem] font-bold text-white md:h-32 md:w-32 md:text-[3rem]">
            {project.title.charAt(0)}
          </span>
        </div>
      )}

      {showGif && gifSrc && (
        <img
          key={gifKey}
          src={gifSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  )
}

export default ProjectMedia
