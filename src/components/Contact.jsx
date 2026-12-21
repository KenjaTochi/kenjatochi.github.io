import { useEffect, useRef, useState } from 'react'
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
  'mb-8 w-full rounded-[0.5rem] border-[1.5px] border-solid border-secondary bg-field p-4 text-[0.938rem] font-semibold outline-none md:text-[1rem]'

const Contact = () => {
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
      <SectionTitle>Contact Me</SectionTitle>

      <div className="flex flex-row justify-center md:self-end md:pb-10">
        {socialLinks.map(({ href, label, icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="mb-4 text-[1.5rem] text-secondary hover:text-accent md:mr-8"
          >
            <i className={icon} aria-hidden="true"></i>
          </a>
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-[1024px] grid-cols-[100%] gap-x-8 px-4 md:justify-items-center">
        <form
          action="https://formspree.io/f/maqdobll"
          method="POST"
          id="contact-form"
          onSubmit={handleSubmit}
          className="flex w-full flex-wrap md:w-[360px]"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            className={inputClasses}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className={inputClasses}
            required
          />

          <textarea
            name="message"
            placeholder="Message"
            rows="8"
            className={inputClasses}
            required
          />

          <button
            type="submit"
            className="ml-auto block shrink-0 grow basis-[50px] cursor-pointer appearance-auto rounded-[50px] border-0 bg-primary px-8 py-[14px] text-[0.938rem] text-white outline-none transition-all duration-300 ease-[ease] hover:-translate-y-[3px] hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] md:text-[1rem]"
          >
            Send
          </button>
        </form>

        <p
          id="form-status"
          className={`mt-[15px] font-semibold text-accent ${
            showStatus ? 'block' : 'hidden'
          }`}
        >
          Message sent successfully!
        </p>
      </div>
    </section>
  )
}

export default Contact
