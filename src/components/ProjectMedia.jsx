import { assetPath } from '../utils/assetPath.js'
import { useHoverGif } from '../utils/useHoverGif.js'

const ProjectMedia = ({ project }) => {
  const { gifKey, gifSrc, showGif, handlePointerEnter, handlePointerLeave } =
    useHoverGif({ gif: project.gif, disabled: Boolean(project.video) })

  const shadowClasses =
    'shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]'
  const isContained = project.imageFit === 'contain'
  const frameClasses = isContained
    ? 'mx-auto w-fit max-w-full'
    : 'aspect-video w-full'
  const imageFitClass = isContained
    ? 'block h-auto max-h-[34rem] w-auto max-w-full object-contain'
    : 'h-full w-full object-cover'

  if (project.video) {
    return (
      <video
        controls
        muted
        playsInline
        aria-label={project.alt ?? project.title}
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
