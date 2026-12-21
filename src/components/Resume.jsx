import SectionTitle from './SectionTitle.jsx'

const Resume = () => {
  return (
    <article id="resume" className="py-4 md:py-8">
      <SectionTitle>Resume</SectionTitle>

      <div className="mx-auto max-w-200 px-4">
        <div className="rounded-2xl bg-raised p-6 shadow-[0_10px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_25px_rgba(0,0,0,0.35)] md:p-8">
          <header className="border-b border-secondary pb-6 text-center">
            <h2 className="text-[1.5rem] font-bold text-ink md:text-[2rem]">
              Ethan H.R. Cox
            </h2>
            <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.9rem] font-semibold text-accent">
              <a href="tel:+19123878211" className="hover:underline">
                Cell
              </a>
              <a href="mailto:ecox46@gatech.edu" className="hover:underline">
                Email
              </a>
              <a
                href="https://www.linkedin.com/in/ethan-hr-cox/"
                className="hover:underline"
              >
                LinkedIn
              </a>
              <a href="https://kenjatochi.github.io/" className="hover:underline">
                Github
              </a>
            </div>
          </header>

          <div className="mt-6 space-y-5 text-left">
            <section>
              <h3 className="mb-2 border-b border-current pb-1 font-bold uppercase">
                Education
              </h3>

              <div className="mb-2">
                <p>
                  <strong>Georgia Southern University</strong> | Statesboro, GA
                </p>
                <p>
                  Bachelor of Science in Computer Science | July 2026 | GPA:
                  3.89 | Magna Cum Laude
                </p>
                <p>Certification: Game Programming</p>
              </div>

              <div>
                <p>
                  <strong>South Georgia State College</strong> | Waycross, GA
                </p>
                <p>
                  Associate of Science in Computer Science | July 2024 | GPA:
                  3.85 | Honor Graduate
                </p>
              </div>
            </section>

            <section>
              <h3 className="mb-2 border-b border-current pb-1 font-bold uppercase">
              Technical Skills
              </h3>
              <p>
                <strong>Languages and Markup:</strong> Java, Python, C#,
                GDScript, HTML, CSS
              </p>
              <p>
                <strong>Software and Tools:</strong> Linux, jGRASP, Unity,
                Godot, GitHub, Visual Studio, Microsoft Office, FlashPrint 5,
                Ultimaker Cura, Blender, Wireshark, Formspree
              </p>
            </section>

            <section>
              <h3 className="mb-2 border-b border-current pb-1 font-bold uppercase">Project Experience</h3>

              <div className="space-y-3">
                <div>
                  <p>
                    <strong>Computer Vision Capstone</strong> | Python | May
                    2026 – July 2026
                  </p>
                  <ul className="list-disc pl-5">
                    <li>Developed Python scripts for model training and detection.</li>
                  </ul>
                </div>

                <div>
                  <p>
                    <strong>Credit Card Fraud Detection</strong> | Python,
                    PyTorch | February 2026 – May 2026
                  </p>
                  <ul className="list-disc pl-5">
                    <li>
                      Preprocessed a Kaggle credit card dataset and used
                      stratified sampling to preserve class proportions across
                      training, validation, and test sets.
                    </li>
                    <li>
                      Evaluated model performance with a classification report
                      and confusion matrix, focusing on precision, recall, and
                      F1 score.
                    </li>
                  </ul>
                </div>

                <div>
                  <p>
                    <strong>Arms Race</strong> | GDScript, Godot | August 2025 –
                    December 2025
                  </p>
                  <ul className="list-disc pl-5">
                    <li>
                      Built pause menus, settings panels, and audio controls for
                      a 2D platform fighter.
                    </li>
                    <li>
                      Implemented timed rounds with randomized rules, integrated
                      multiple maps, and designed a character upgrade framework.
                    </li>
                  </ul>
                </div>

                <div>
                  <p>
                    <strong>Shopping Website</strong> | HTML, CSS, Node.js |
                    June 2025 – July 2025
                  </p>
                  <ul className="list-disc pl-5">
                    <li>
                      Built an e-commerce site with a JSON product catalog and
                      server-side templates.
                    </li>
                    <li>
                      Added dynamic search, category filters, and a shopping cart
                      that updates automatically.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h3 className="mb-2 border-b border-current pb-1 font-bold uppercase">Work Experience</h3>

              <div className="space-y-3">
                <div>
                  <p>
                    <strong>402d Software Engineering Group</strong> | Computer
                    Scientist
                  </p>
                  <p>Warner Robins, GA | July 2026 – Present</p>
                </div>

                <div>
                  <p>
                    <strong>Cox 3-D Prints</strong> | Sole Proprietor | January
                    2023 – January 2025
                  </p>
                  <ul className="list-disc pl-5">
                    <li>
                      Founded a 3D printing business and partnered with local
                      colleges.
                    </li>
                    <li>Built outreach tools using Google Domains and Google Sites.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h3 className="mb-2 border-b border-current pb-1 font-bold uppercase">Activities</h3>

              <div className="space-y-3">
                <div>
                  <p>
                    <strong>George Anne Media Group</strong> | Reflector Staff |
                    March 2025 – May 2025
                  </p>
                  <ul className="list-disc pl-5">
                    <li>
                      Added more than 10,000 contacts to the email outreach
                      database and earned over $1,000 in commission.
                    </li>
                  </ul>
                </div>

                <div>
                  <p>
                    <strong>Association for Computing Machinery</strong> |
                    Marketer | August 2024 – Present
                  </p>
                  <ul className="list-disc pl-5">
                    <li>
                      Manage promotional campaigns across three channels,
                      doubling student meeting attendance.
                    </li>
                  </ul>
                </div>

                <div>
                  <p>
                    <strong>Institute of Electrical and Electronics Engineers</strong>{' '}
                    | Member | August 2024 – Present
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="mb-2 border-b border-current pb-1 font-bold uppercase">
                Awards and Certifications
              </h3>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  <strong>President&apos;s List:</strong> Georgia Southern
                  University (Fall 2025, Fall 2024); South Georgia State College
                  (Spring 2023, Fall 2022).
                </li>
                <li>
                  <strong>Dean&apos;s List:</strong> Georgia Southern University
                  (Spring 2026); South Georgia State College (Spring 2024, Fall
                  2023).
                </li>
                <li>
                  <strong>Academic Honors List:</strong> South Georgia State
                  College (Summer 2024, Summer 2023).
                </li>
                <li>
                  <strong>Part 107 Remote Pilot Certificate:</strong> Federal
                  Aviation Administration, May 2023.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  )
}

export default Resume