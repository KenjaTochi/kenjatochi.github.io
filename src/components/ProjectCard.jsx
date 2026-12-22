import { assetPath } from '../utils/assetPath.js'

const cardClasses =
  'project-card block overflow-hidden rounded-2xl bg-raised shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-all duration-300 ease-[ease] hover:-translate-y-1.5 dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]'

const monthNames = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const formatMonth = (value) => {
  const [year, month] = value.split('-')
  return `${monthNames[Number(month) - 1]} ${year}`
}

const formatDateRange = (start, end) => {
  const startLabel = formatMonth(start)
  if (!end) return `${startLabel} – Present`
  const endLabel = formatMonth(end)
  return start === end ? startLabel : `${startLabel} – ${endLabel}`
}

const ProjectCard = ({ project }) => {
  const link = project.link?.trim()

  const content = (
    <>
      {project.image ? (
        <picture className="contents">
          {project.imageAvif && (
            <source srcSet={assetPath(project.imageAvif)} type="image/avif" />
          )}
          <img
            src={assetPath(project.image)}
            alt={project.alt}
            className="h-45 w-full object-cover"
          />
        </picture>
      ) : (
        <div className="flex h-45 w-full items-center justify-center bg-field">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-[2rem] font-bold text-white">
            {project.title.charAt(0)}
          </span>
        </div>
      )}
      <div className="p-4 text-center">
        <h3 className="mb-2 mt-[1em] text-[1.17em] font-bold text-accent">
          {project.title}
          <span className="mt-1 block text-[0.85rem] font-normal italic opacity-75">
            {formatDateRange(project.start, project.end)}
          </span>
        </h3>
        <p className="text-[0.9rem] text-muted">{project.description}</p>
      </div>
    </>
  )

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClasses}
      >
        {content}
      </a>
    )
  }

  return <div className={cardClasses}>{content}</div>
}

export default ProjectCard
