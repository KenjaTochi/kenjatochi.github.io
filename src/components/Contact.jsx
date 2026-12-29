import { useEffect, useRef, useState } from 'react'
import BusinessCard from './BusinessCard.jsx'
import SectionTitle, { sectionClasses } from './SectionTitle.jsx'

const socialLinks = [
  {
    href: 'https://www.linkedin.com/in/ethan-hr-cox/',
    label: 'LinkedIn',
    icon: 'bx bxl-linkedin',
  },
  {
    href: 'https://www.cox3dprints.com/',
    label: 'Cox 3D Prints',
    icon: 'bx bxs-business',
  },
  {
    href: 'https://github.com/KenjaTochi',
    label: 'GitHub',
    icon: 'bx bxl-github',
  },
]

const inputClasses =
  'mb-8 w-full rounded-lg border-[1.5px] border-solid border-secondary bg-field p-4 text-[0.938rem] font-semibold outline-none md:text-[1rem]'

const Contact = ({ title = 'Contact Me', intro = '' }) => {
  const [showStatus, setShowStatus] = useState(false)
  const statusTimeout = useRef(null)

  useEffect(() => () => clearTimeout(statusTimeout.current), [])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        form.reset()
        setShowStatus(true)

        clearTimeout(statusTimeout.current)
        statusTimeout.current = setTimeout(() => setShowStatus(false), 4000)
      } else {
        window.alert('Oops! Something went wrong.')
      }
    } catch {
      window.alert('Error sending message.')
    }
  }

  return (
    <section id="contact" className={sectionClasses}>
      <SectionTitle>{title}</SectionTitle>

      {intro && (
        <p className="mx-auto mb-8 max-w-175 px-4 text-center leading-[1.6] text-body">
          {intro}
        </p>
      )}

      <div className="mb-8 flex flex-wrap items-center justify-center gap-4 md:mb-10 md:gap-5">
        {socialLinks.map(({ href, label, icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="button inline-flex h-13 w-13 items-center justify-center rounded-full p-0 text-[1.65rem] leading-none"
          >
            <i className={icon} aria-hidden="true"></i>
          </a>
        ))}
      </div>

      <div className="mx-auto flex w-full flex-col items-center gap-y-10 px-4">
        <BusinessCard />

        <div className="flex w-full max-w-90 flex-col">
          <form
            action="https://formspree.io/f/maqdobll"
            method="POST"
            id="contact-form"
            onSubmit={handleSubmit}
            className="flex w-full flex-wrap"
          >
            <input
              type="text"
              name="name"
              aria-label="Name"
              placeholder="Name"
              className={inputClasses}
              required
            />

            <input
              type="email"
              name="email"
              aria-label="Email"
              placeholder="Email"
              className={inputClasses}
              required
            />

            <textarea
              name="message"
              aria-label="Message"
              placeholder="Message"
              rows="8"
              className={inputClasses}
              required
            />

            <button
              type="submit"
              className="button ml-auto block shrink-0 grow basis-12.5 cursor-pointer appearance-auto border-0 text-[0.938rem] outline-none md:text-[1rem]"
            >
              Submit
            </button>
          </form>

          <p
            id="form-status"
            className={`mt-3.75 font-semibold text-accent ${
              showStatus ? 'block' : 'hidden'
            }`}
          >
            Message sent successfully!
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
