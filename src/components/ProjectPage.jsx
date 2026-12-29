import { getProjectBySlug } from '../data/projects.js'
import { assetPath } from '../utils/assetPath.js'
import { formatProjectDateRange } from '../utils/projectDates.js'
import LinkIcon, { getLinkIcon } from './LinkIcon.jsx'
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

const resourceTypeLabels = {
  asset: 'Asset pack',
  sound: 'Sound effect',
  music: 'Music',
  tutorial: 'Tutorial',
}

const getResourceSource = (href) => {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

const Paragraphs = ({ paragraphs, className = '' }) => (
  <div className={`space-y-4 leading-[1.6] text-body ${className}`}>
    {paragraphs.map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ))}
  </div>
)

const ResourceList = ({ resources }) => (
  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
    {resources.map((resource) => {
      const iconType = getLinkIcon(resource.href, resource.type ?? 'link')
      const source = getResourceSource(resource.href)
      return (
        <li key={resource.href}>
          <a
            href={resource.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 leading-normal text-body transition-colors hover:text-accent"
          >
            <LinkIcon
              type={iconType}
              className="mt-1 h-4 w-4 shrink-0 text-accent"
            />
            <span>
              {resource.label}
              {resource.type && (
                <span className="text-[0.8rem] text-muted">
                  {' '}
                  · {resourceTypeLabels[resource.type] ?? resource.type}
                </span>
              )}
              {source && (
                <span className="text-[0.8rem] text-muted"> · {source}</span>
              )}
            </span>
          </a>
        </li>
      )
    })}
  </ul>
)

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
        {hasLinks
          ? project.links.map((link) =>
              link.pending ? (
                <span
                  key={link.label}
                  aria-disabled="true"
                  className="button pointer-events-none inline-flex cursor-default items-center gap-2 opacity-60"
                >
                  <LinkIcon type={link.icon ?? 'link'} />
                  {link.label}
                </span>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button inline-flex items-center gap-2"
                >
                  <LinkIcon
                    type={link.icon ?? getLinkIcon(link.href, 'globe')}
                  />
                  {link.label}
                </a>
              ),
            )
          : fallbackLinks.map((link) => (
              <a
                key={link.label}
                href={`${base}${link.path}`}
                className="button"
              >
                {link.label}
              </a>
            ))}
      </div>

      <div className="mx-auto w-full max-w-5xl px-4">
        <ProjectMedia project={project} />
        {project.gallery.length > 0 && (
          <div className="mx-auto mt-4 grid max-w-md gap-4">
            {project.gallery.map((item) => (
              <img
                key={item.src}
                src={assetPath(item.src)}
                alt={item.alt}
                loading="lazy"
                className="aspect-3/4 w-full rounded-2xl bg-field object-contain shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
              />
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>Overview</h2>
        <p className="text-[0.9rem] italic text-muted">
          {formatProjectDateRange(project)}
        </p>
        <Paragraphs paragraphs={project.overview} className="mt-3" />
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
        <Paragraphs paragraphs={project.challenges} />
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>Outcome</h2>
        <Paragraphs paragraphs={project.outcome} />
      </div>

      {project.resources.length > 0 && (
        <div className="mx-auto mt-14 max-w-200 px-4">
          <h2 className={subheadingClasses}>Resources</h2>
          <p className="leading-[1.6] text-body">
            External tutorials, assets, music, and sound effects I used while
            making this project. None of these are my own work.
          </p>
          <ResourceList resources={project.resources} />
        </div>
      )}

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
