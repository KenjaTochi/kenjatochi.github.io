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

      <a
        href="#contact"
        className="grow shrink-0 basis-[50px] rounded-[50px] bg-primary px-8 py-[14px] text-white transition-all duration-300 ease-[ease] hover:-translate-y-[3px] hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)]"
      >
        Contact Me
      </a>
    </div>

    <div className="relative flex items-center justify-center before:absolute before:z-0 before:h-[280px] before:w-[280px] before:rounded-[50%] before:bg-primary before:content-[''] mobile:before:h-[200px] mobile:before:w-[200px]">
      <picture className="contents">
        <source srcSet="images/portfolio.avif" type="image/avif" />
        <img
          src="images/portfolio.webp"
          alt="Ethan Cox"
          className="relative z-[1] h-[240px] w-[240px] rounded-[50%] object-cover transition-[transform] duration-300 ease-[ease] hover:[transform:scale(1.15)]"
        />
      </picture>
    </div>
  </section>
)

export default Home
