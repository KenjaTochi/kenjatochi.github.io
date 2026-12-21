import { assetPath } from '../utils/assetPath.js'
import SectionTitle from './SectionTitle.jsx'

const subheadingClasses =
  'mb-4 text-[1.25rem] font-bold text-accent md:text-[1.5rem]'

const AboutPage = () => {
  const base = import.meta.env.BASE_URL

  return (
    <article id="about-page" className="py-4 md:py-8">
      <SectionTitle>About Me</SectionTitle>

      <div className="mx-auto max-w-200 px-4">
        <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="leading-[1.6] text-body">
              Hi, I’m Ethan — a Computer Science major who enjoys exploring
              emerging technologies and building practical solutions to
              real-world problems. I’m especially interested in combining
              technical skills with entrepreneurship, and I’m always looking
              for opportunities to learn, collaborate, and grow.
            </p>
            <p className="mt-5 leading-[1.6] text-body">
              This page is a longer version of the short introduction on my
              homepage. It is placeholder copy for now: a place to share the
              projects, classes, hobbies, and detours that have shaped how I
              work and what I want to build next.
            </p>
          </div>

          <picture>
            <source
              srcSet={assetPath('images/portfolio.avif')}
              type="image/avif"
            />
            <img
              src={assetPath('images/portfolio.webp')}
              alt="Ethan Cox"
              className="mx-auto h-60 w-60 rounded-full object-cover shadow-[0_10px_25px_rgba(0,0,0,0.12)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)] md:h-70 md:w-70"
            />
          </picture>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>How I Got Into Tech</h2>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="leading-[1.6] text-body">
              Filler text: My interest in technology started with curiosity
              about how things worked and grew into a habit of taking things
              apart, rebuilding them, and learning from the mistakes along the
              way. What began as small experiments turned into a decision to
              study computer science and turn that curiosity into a craft.
            </p>
            <p className="mt-5 leading-[1.6] text-body">
              Filler text: Along the way I have picked up a mix of software and
              hardware experience — from web apps and games to 3D printing and
              tinkering with electronics. I like projects that combine creative
              problem solving with practical results, and I enjoy the process
              of turning a rough idea into something people can actually use.
            </p>
          </div>

          <picture>
            <source
              srcSet={assetPath('images/3dprinter.avif')}
              type="image/avif"
            />
            <img
              src={assetPath('images/3dprinter.webp')}
              alt="3D printing projects"
              className="h-60 w-full rounded-2xl object-cover shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
            />
          </picture>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>Beyond the Keyboard</h2>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <picture className="md:order-first">
            <source
              srcSet={assetPath('images/drone.avif')}
              type="image/avif"
            />
            <img
              src={assetPath('images/drone.webp')}
              alt="Drone flying and aerial photography"
              className="h-60 w-full rounded-2xl object-cover shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
            />
          </picture>

          <div>
            <p className="leading-[1.6] text-body">
              Filler text: When I am not at a computer, I am usually flying
              drones, designing parts to print, or finding a reason to take a
              project one step further than planned. I enjoy work that gives
              me a chance to step away from a screen and then bring what I
              learned back to the next build.
            </p>
            <p className="mt-5 leading-[1.6] text-body">
              Filler text: I care about curiosity, clear communication, and
              staying a student even after a project ships. The best teams I
              have worked with were the ones that traded ideas openly,
              welcomed questions, and were willing to try a different approach
              when something did not work.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-175 px-4 pb-4 text-center">
        <h2 className={subheadingClasses}>What’s Next</h2>
        <p className="leading-[1.6] text-body">
          Filler text: Right now I’m looking for opportunities to keep building
          useful things, collaborate with people who care about their craft,
          and explore where software, entrepreneurship, and hands-on making
          intersect.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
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

export default AboutPage
