import { assetPath } from '../utils/assetPath.js'
import ProfileHeadshot from './ProfileHeadshot.jsx'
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
              Hi, I’m Ethan! I’m a little unusual because I have two middle
              names, but that’s not why you’re here. I’m a Computer Science
              major who enjoys exploring new and interesting technologies and
              trying to build solutions to real-world problems. I’m especially
              interested in combining my technical skills with
              entrepreneurship, and I’m always looking for opportunities to
              learn, collaborate, and grow.
            </p>
            <p className="mt-5 leading-[1.6] text-body">
              If you made it this far, you probably aren’t a recruiter. I’m 23
              as of writing this, and this page is really supposed to show more
              of myself. It’s a longer version of the short introduction on my
              homepage. I built this website back in April 2025, and I had a
              lot of fun researching other people’s designs and figuring out
              how to make certain elements. I actually used the base splash
              page at a recruiting event and got a full-time job offer from it.
              I wrote my entire CSS in one file, and it took me all week and
              about 100 commits to put it together.
            </p>
          </div>

          <ProfileHeadshot
            sizeClasses="h-60 w-60 md:h-70 md:w-70"
            frameClasses="mx-auto"
            imageClasses="shadow-[0_10px_25px_rgba(0,0,0,0.12)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-200 px-4">
        <h2 className={subheadingClasses}>How I Got Into Tech</h2>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="leading-[1.6] text-body">
              I think a lot of people sort of know they want to get into tech
              really early, whether for the money or for the skills. I had no
              idea what I wanted to do, and it took me until I took my first CS
              class to know if college was right for me, let alone CS. I almost
              gave up several times in my journey, and it gets hard, but it
              also gets easier. I think my first mistake was not jumping into
              CS sooner. I was scared of it, so I did the bare minimum for so
              long that I never built real skills. It wasn’t until I got to
              university that I realized there was so much I could do without
              spending years of my life preparing for it. For example, this
              website. Although this new refactor took several days, my first
              portfolio page took me an entire day. I had made at least three
              websites before then, so I got the hang of it (eventually). I
              think the people who pushed me the most were my brothers. One is
              a CS major himself, and the other is a mechanical engineer (who
              is basically a CS major).
            </p>
            <p className="mt-5 leading-[1.6] text-body">
              Along the way to becoming more comfortable with CS, I thought I
              should develop my other hobbies into skills. I started with 3D
              printing. I bought an Ender 3 V2 and went to town printing
              objects I could find online, with the intent to make a business.
              Although that is a story for another day, I learned a lot of
              entrepreneurial skills. Flying drones was something I did in
              high school, and I told myself I would continue. It gives me a
              chance to see the world from a new perspective and meet cool
              people. I think one of the coolest things I have done was
              soldering my own calculator.
            </p>
            <p className="mt-5 leading-[1.6] text-body">
              I have picked up a mix of software and hardware experience — from
              web apps and games to 3D printing and tinkering with electronics.
              I like projects that combine creative problem solving with
              practical results, and I enjoy the process of turning a rough
              idea into something people can actually use.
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
              Although my major is CS, I do like to take a break from the
              screen. I have run a 4k (although not a very good one), and I
              have traveled to certain parts of the world like the Dominican
              Republic and the Bahamas. Maybe one day I’ll go to Japan too. I
              still want to do a lot, and this page is supposed to express
              that.
            </p>
            <p className="mt-5 leading-[1.6] text-body">
              I care about curiosity, clear communication, and staying a
              student even after a project or class is finished. The best
              teams I have worked with were the ones that traded ideas openly,
              welcomed questions, and were willing to try a different approach
              when something did not work. Although I think everyone has had
              their fair share of the other side, it’s really important to make
              connections whenever and wherever you can. It’s wild how small
              the world really is.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-175 px-4 pb-4 text-center">
        <h2 className={subheadingClasses}>What’s Next</h2>
        <p className="leading-[1.6] text-body">
          Right now I am busy working on my master’s, but I am still looking
          for opportunities to keep building useful things, collaborating with
          people who care about their craft, and exploring where software,
          entrepreneurship, and hands-on making intersect.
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
