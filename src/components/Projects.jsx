import { projects } from '../data/projects.js'
import SectionTitle, { sectionClasses } from './SectionTitle.jsx'

const Projects = () => (
  <section id="mywork" className={sectionClasses}>
    <SectionTitle>Projects</SectionTitle>

    <div className="mx-auto grid w-full max-w-[1024px] grid-cols-3 gap-8 px-4 max-md:grid-cols-1 md:grid-rows-2">
      {projects.map((project) => (
        <div
          key={project.title}
          className="overflow-hidden rounded-[16px] bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-all duration-300 ease-[ease] hover:-translate-y-[6px]"
        >
          <img
            src={project.image}
            alt={project.alt}
            className="h-[180px] w-full object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="mb-2 mt-[1em] text-[1.17em] font-bold text-primary">
              {project.title}{' '}
              <span className="ml-2 text-[0.85rem] italic opacity-75">
                {project.year}
              </span>
            </h3>
            <p className="text-[0.9rem] text-[#555]">{project.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default Projects
