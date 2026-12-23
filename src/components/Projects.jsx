import { featuredProjects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import SectionTitle, { sectionClasses } from './SectionTitle.jsx'

const Projects = () => (
  <section id="mywork" className={sectionClasses}>
    <SectionTitle>Featured Projects</SectionTitle>

    <div className="mx-auto grid w-full max-w-5xl grid-cols-3 gap-8 px-4 max-md:grid-cols-1 md:grid-rows-2">
      {featuredProjects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>
  </section>
)

export default Projects
