import { Fragment } from 'react'
import { resume } from '../data/resume.js'
import { assetPath } from '../utils/assetPath.js'
import SectionTitle from './SectionTitle.jsx'

const sectionHeadingClasses =
  'mb-1.5 border-b border-current pb-0.5 text-[0.9375rem] font-bold uppercase tracking-[0.02em] md:text-[1rem]'

const Entry = ({ entry }) => (
  <div>
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
      <p>
        {entry.href ? (
          <a
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold hover:underline"
          >
            {entry.title}
          </a>
        ) : (
          <strong>{entry.title}</strong>
        )}
        {' | '}
        {entry.meta}
      </p>
      <p className="shrink-0 whitespace-nowrap text-[0.75rem] md:text-[0.8125rem]">
        {entry.date}
      </p>
    </div>

    {entry.bullets && (
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        {entry.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    )}
  </div>
)

const ResumeSection = ({ title, children }) => (
  <section>
    <h3 className={sectionHeadingClasses}>{title}</h3>
    {children}
  </section>
)

const EntryList = ({ entries }) => (
  <div className="space-y-2">
    {entries.map((entry) => (
      <Entry key={entry.title} entry={entry} />
    ))}
  </div>
)

const Resume = () => {
  const { name, contact, education, skillGroups, awards } = resume

  return (
    <article id="resume" className="py-4 md:py-8">
      <SectionTitle>Resume</SectionTitle>

      <div className="mx-auto max-w-200 px-4">
        <div className="mb-5 flex justify-center">
          <a
            href={assetPath('Ethan-Cox-Resume.pdf')}
            download="Ethan-Cox-Resume.pdf"
            type="application/pdf"
            className="button inline-flex items-center gap-2 text-[0.938rem] md:text-[1rem]"
          >
            <i className="bx bx-download text-[1.25rem]" aria-hidden="true" />
            Download Resume (PDF)
          </a>
        </div>

        <div className="rounded-2xl bg-raised p-5 shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)] sm:p-6 md:p-8">
          <header className="border-b border-secondary pb-3.5 text-center">
            <h2 className="text-[1.5rem] font-bold uppercase tracking-[0.04em] text-ink md:text-[1.875rem]">
              {name}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[0.78rem] font-semibold text-accent md:text-[0.85rem]">
              {contact.map((item, index) => (
                <Fragment key={item.href}>
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden text-secondary sm:inline"
                    >
                      |
                    </span>
                  )}
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      item.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="whitespace-nowrap hover:underline"
                  >
                    {item.label}
                  </a>
                </Fragment>
              ))}
            </div>
          </header>

          <div className="mt-3.5 space-y-4 text-[0.8125rem] leading-[1.45] text-secondary md:text-[0.875rem]">
            <ResumeSection title="Education">
              <div className="space-y-1.5">
                {education.map((item) => (
                  <div key={item.school}>
                    <p>
                      <strong>{item.school}</strong>
                      {item.detail}
                    </p>
                    <div className="space-y-0.5">
                      {item.programs.map((program) =>
                        program.degree ? (
                          <p key={program.degree}>
                            <span className="italic">{program.degree}</span>
                            {program.details && `, ${program.details}`}
                            {program.honors && (
                              <>
                                {' '}
                                <strong>{program.honors}</strong>
                              </>
                            )}
                          </p>
                        ) : (
                          <p key={program.text} className="italic">
                            {program.text}
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ResumeSection>

            <ResumeSection title="Technical Skills">
              <div className="space-y-0.5">
                {skillGroups.map((group) => (
                  <p key={group.label}>
                    <strong>{group.label}</strong> {group.items}
                  </p>
                ))}
              </div>
            </ResumeSection>

            <ResumeSection title="Project Experience">
              <EntryList entries={resume.projectExperience} />
            </ResumeSection>

            <ResumeSection title="Work Experience">
              <EntryList entries={resume.workExperience} />
            </ResumeSection>

            <ResumeSection title="Activities">
              <EntryList entries={resume.activities} />
            </ResumeSection>

            <ResumeSection title="Awards and Certificates">
              <div className="space-y-0.5">
                {awards.map((award) => (
                  <p key={award.label}>
                    <strong>{award.label}</strong> {award.detail}
                  </p>
                ))}
              </div>
            </ResumeSection>
          </div>
        </div>
      </div>
    </article>
  )
}

export default Resume
