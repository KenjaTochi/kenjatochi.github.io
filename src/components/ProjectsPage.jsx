import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import SectionTitle from './SectionTitle.jsx'

const ProjectsPage = () => (
  <section id="projects-page" className="py-4 md:py-8">
    <SectionTitle>All Projects</SectionTitle>

    <p className="mx-auto mb-10 max-w-175 px-4 text-center leading-[1.6] text-body">
      This is the full collection of projects I have worked on — a mix of
      coursework, game development, web experiments, and hands-on builds. Some
      of the entries here are filler placeholders while I keep adding to the
      list.
    </p>

    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>

    <p className="mt-10 text-center text-[0.9rem] text-muted">
      More projects are on the way.
    </p>
  </section>
)

export default ProjectsPage
