import { versions } from '../data/versions.js'
import SectionTitle from './SectionTitle.jsx'

const formatDate = (isoDate) =>
  new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`))

const Versions = () => (
  <section id="versions" className="py-4 md:py-8">
    <SectionTitle>Version History</SectionTitle>

    <p className="mx-auto mb-10 max-w-175 px-4 text-center leading-[1.6] text-body">
      The site follows semantic versioning (major.minor.patch). Each release
      links to the commit it was tagged from.
    </p>

    <ol className="mx-auto max-w-175 space-y-4 px-4">
      {versions.map((release, index) => (
        <li
          key={release.version}
          className={`rounded-2xl bg-raised p-5 shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)] md:p-6 ${
            index === 0 ? 'border border-accent' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-[0.78rem] font-bold text-white">
                v{release.version}
              </span>
              <h2 className="text-[1.05rem] font-bold text-ink md:text-[1.15rem]">
                {release.title}
              </h2>
              {index === 0 && (
                <span className="rounded-full border border-accent px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-accent">
                  Current
                </span>
              )}
            </div>
            <time
              dateTime={release.date}
              className="text-[0.78rem] font-semibold text-muted"
            >
              {formatDate(release.date)}
            </time>
          </div>

          <p className="mt-2.5 leading-[1.6] text-body">{release.summary}</p>

          <a
            href={`https://github.com/KenjaTochi/kenjatochi.github.io/commit/${release.commit}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-block font-mono text-[0.75rem] text-accent underline-offset-2 hover:underline"
          >
            Commit {release.commit}
          </a>
        </li>
      ))}
    </ol>
  </section>
)

export default Versions
