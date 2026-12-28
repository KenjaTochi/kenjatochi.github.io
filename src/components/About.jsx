import { assetPath } from '../utils/assetPath.js'
import SectionTitle, { sectionClasses } from './SectionTitle.jsx'

const notableSkills = [
  { name: 'Java', icon: 'images/skills/java.svg' },
  { name: 'Python', icon: 'images/skills/python.svg' },
  { name: 'HTML', icon: 'images/skills/html.svg' },
  { name: 'CSS', icon: 'images/skills/css.svg' },
  { name: 'GDScript', icon: 'images/skills/gdscript.svg' },
  { name: 'Linux', icon: 'images/skills/linux.svg', invertInDark: true },
  { name: 'C#', icon: 'images/skills/csharp.svg' },
]

const About = () => (
  <section id="about" className={`mt-[-6%] ${sectionClasses}`}>
    <SectionTitle>About Me</SectionTitle>

    <div className="mx-auto grid w-full max-w-175 grid-cols-[100%] gap-x-8 px-4 md:max-w-200">
      <p className="text-justify leading-[1.6] text-body">
        Hi, I’m a Computer Science major who enjoys exploring emerging
        technologies and building practical solutions to real-world problems.
        I’m especially interested in combining technical skills with
        entrepreneurship, and I’m always looking for opportunities to learn,
        collaborate, and grow.
      </p>

      <p className="mt-5 text-justify italic opacity-80">
        “Sometimes you don’t know when you’re taking the first step through a
        door until you’re already inside.”
        <br />
        <br />
        — Ann Voskamp
      </p>

      <div className="mt-8">
        <h3 className="mb-4 text-center text-[1.05rem] font-bold text-accent md:text-[1.15rem]">
          Notable Skills
        </h3>
        <ul className="flex flex-wrap justify-center gap-3">
          {notableSkills.map(({ name, icon, invertInDark }) => (
            <li
              key={name}
              className="flex w-20 flex-col items-center gap-2 rounded-2xl bg-raised px-2 py-3 shadow-[0_8px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_20px_rgba(0,0,0,0.3)]"
            >
              <img
                src={assetPath(icon)}
                alt=""
                aria-hidden="true"
                draggable={false}
                className={`h-10 w-10 object-contain ${invertInDark ? 'dark:invert' : ''}`}
              />
              <span className="text-[0.75rem] font-semibold text-ink">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)

export default About
