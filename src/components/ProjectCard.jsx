import { assetPath } from '../utils/assetPath.js'
import { formatProjectDateRange } from '../utils/projectDates.js'

const cardClasses =
  'project-card block overflow-hidden rounded-2xl bg-raised shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-all duration-300 ease-[ease] hover:-translate-y-1.5 dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]'

const ProjectCard = ({ project }) => (
  <a
    href={`${import.meta.env.BASE_URL}projects/${project.slug}`}
    className={cardClasses}
  >
    {project.image ? (
      <picture className="contents">
        {project.imageAvif && (
          <source srcSet={assetPath(project.imageAvif)} type="image/avif" />
        )}
        <img
          src={assetPath(project.image)}
          alt={project.alt}
          className={`h-45 w-full ${
            project.imageFit === 'contain'
              ? 'bg-field object-contain'
              : 'object-cover'
          }`}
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
          {formatProjectDateRange(project)}
        </span>
      </h3>
      <p className="text-[0.9rem] text-muted">{project.description}</p>
    </div>
  </a>
)

export default ProjectCard
