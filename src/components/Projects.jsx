import { projects } from '../data/projects.js'
import { assetPath } from '../utils/assetPath.js'
import SectionTitle, { sectionClasses } from './SectionTitle.jsx'

const cardClasses =
  'project-card block overflow-hidden rounded-[16px] bg-raised shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-all duration-300 ease-[ease] hover:-translate-y-[6px] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]'

const ProjectCard = ({ project }) => {
  const link = project.link?.trim()

  const content = (
    <>
      <picture className="contents">
        {project.imageAvif && (
          <source srcSet={assetPath(project.imageAvif)} type="image/avif" />
        )}
        <img
          src={assetPath(project.image)}
          alt={project.alt}
          className="h-[180px] w-full object-cover"
        />
      </picture>
      <div className="p-4 text-center">
        <h3 className="mb-2 mt-[1em] text-[1.17em] font-bold text-accent">
          {project.title}{' '}
          <span className="ml-2 text-[0.85rem] italic opacity-75">
            {project.year}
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

const Projects = () => (
  <section id="mywork" className={sectionClasses}>
    <SectionTitle>Projects</SectionTitle>

    <div className="mx-auto grid w-full max-w-[1024px] grid-cols-3 gap-8 px-4 max-md:grid-cols-1 md:grid-rows-2">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>
  </section>
)

export default Projects
