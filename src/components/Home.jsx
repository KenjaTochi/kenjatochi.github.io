import ProfileHeadshot from './ProfileHeadshot.jsx'

const Home = () => (
  <section
    id="home"
    className="flex items-center justify-between gap-16 mobile:flex-col mobile:gap-8 mobile:text-center"
  >
    <div className="flex-1">
      <h1 className="mb-4 text-[2rem] font-bold text-ink md:text-[3.5rem]">
        Ethan H.R. Cox
        <br />
        <span className="text-accent">Professional Portfolio</span>
      </h1>

      <a href="#contact" className="button grow shrink-0 basis-12.5">
        Contact Me
      </a>
    </div>

    <div className="relative flex items-center justify-center before:absolute before:z-0 before:h-70 before:w-70 before:rounded-[50%] before:bg-primary before:content-[''] mobile:before:h-50 mobile:before:w-50">
      <ProfileHeadshot />
    </div>
  </section>
)

export default Home
