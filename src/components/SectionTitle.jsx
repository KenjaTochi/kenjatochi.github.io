const SectionTitle = ({ children }) => (
  <h2
    className="relative mb-8 mt-4 text-center text-[1.25rem] font-bold text-primary after:absolute after:inset-x-0 after:top-8 after:mx-auto after:h-[0.18rem] after:w-16 after:bg-primary after:content-[''] md:mb-12 md:text-[2rem] md:after:top-12 md:after:w-20"
  >
    {children}
  </h2>
)

export const sectionClasses = 'pb-8 pt-12 md:pb-12 md:pt-16'

export default SectionTitle
