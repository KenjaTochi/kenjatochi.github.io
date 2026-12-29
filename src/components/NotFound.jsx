import ProfileHeadshot from './ProfileHeadshot.jsx'

const homeHref = import.meta.env.BASE_URL

const NotFound = () => (
  <section
    id="home"
    className="flex items-center justify-between gap-16 mobile:flex-col mobile:gap-13 mobile:text-center"
  >
    <div className="flex-1">
      <h1 className="mb-4 text-[2rem] font-bold text-ink md:text-[3.5rem]">
        Sorry!
        <br />
        <span className="text-accent">Page not found</span>
      </h1>
      <p className="mb-6 text-body">
        Error 404 — the page you’re looking for doesn’t exist or may have moved.
        Let’s get you back to the portfolio.
      </p>

      <a href={homeHref} className="button inline-block">
        Back to Home
      </a>
    </div>

    <div className="relative flex items-center justify-center before:absolute before:z-0 before:h-70 before:w-70 before:rounded-[50%] before:bg-primary before:content-[''] mobile:before:h-60 mobile:before:w-60">
      <ProfileHeadshot />
    </div>
  </section>
)

export default NotFound
