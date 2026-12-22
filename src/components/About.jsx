import SectionTitle, { sectionClasses } from './SectionTitle.jsx'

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
    </div>
  </section>
)

export default About
