import { getProjectBySlug } from '../data/projects.js'
import { formatProjectDateRange } from '../utils/projectDates.js'
import NotFound from './NotFound.jsx'
import ProjectMedia from './ProjectMedia.jsx'
import SectionTitle from './SectionTitle.jsx'

const subheadingClasses =
  'mb-4 text-[1.25rem] font-bold text-accent md:text-[1.5rem]'

const fallbackLinks = [
  { label: 'Home', path: '' },
  { label: 'About', path: 'about' },
  { label: 'Contact', path: 'contact' },
]

const ProjectPage = ({ slug }) => {
  const project = getProjectBySlug(slug)
  if (!project) return <NotFound />

  const base = import.meta.env.BASE_URL
  const hasLinks = project.links.length > 0

  return (
    <article id="project-page" className="py-4 md:py-8">
      <SectionTitle>{project.title}</SectionTitle>

      <p className="mx-auto mb-8 max-w-175 px-4 text-center leading-[1.6] text-body">
        {project.description}
      </p>

      <div className="mb-10 flex flex-wrap justify-center gap-4 px-4">
        {hasLinks ? (
          project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              {link.label}
            </a>
          ))
        ) : (
          fallbackLinks.map((link) => (
            <a key={link.label} href={`${base}${link.path}`} className="button">
              {link.label}
            </a>
          ))
        )}
      </div>

      <div className="mx-auto w-full max-w-5xl px-4">
        <ProjectMedia project={project} />
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>Overview</h2>
        <p className="text-[0.9rem] italic text-muted">
          {formatProjectDateRange(project)}
        </p>
        <p className="mt-3 leading-[1.6] text-body">{project.overview}</p>
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>Tools</h2>
        <ul className="list-disc space-y-1 pl-5 leading-[1.6] text-body">
          {project.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>Challenges</h2>
        <p className="leading-[1.6] text-body">{project.challenges}</p>
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>Outcome</h2>
        <p className="leading-[1.6] text-body">{project.outcome}</p>
      </div>

      <div className="mx-auto mt-14 max-w-175 px-4 pb-4 text-center">
        <div className="flex flex-wrap justify-center gap-4">
          <a href={`${base}projects`} className="button">
            See All Projects
          </a>
          <a href={`${base}contact`} className="button">
            Get In Touch
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectPage
