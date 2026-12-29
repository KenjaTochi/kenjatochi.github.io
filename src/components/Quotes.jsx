import { useState } from 'react'
import { quotes } from '../data/quotes.js'
import SectionTitle from './SectionTitle.jsx'

const randomQuoteIndex = (exclude = null) => {
  if (quotes.length <= 1) return 0

  const poolSize = exclude === null ? quotes.length : quotes.length - 1
  const index = Math.floor(Math.random() * poolSize)
  return exclude !== null && index >= exclude ? index + 1 : index
}

const Quotes = () => {
  const [quoteIndex, setQuoteIndex] = useState(() => randomQuoteIndex())
  const quote = quotes[quoteIndex]

  return (
    <section
      id="quotes"
      className="flex flex-col items-center py-10 text-center md:py-16"
    >
      <SectionTitle>Random Quote</SectionTitle>

      {quote ? (
        <>
          <blockquote className="max-w-3xl" aria-live="polite">
            <p className="text-[1.25rem] italic leading-[1.6] text-body md:text-[1.5rem]">
              “{quote.text}”
            </p>
            <footer className="mt-5 font-semibold text-accent">
              — {quote.author}
            </footer>
          </blockquote>

          <button
            type="button"
            onClick={() =>
              setQuoteIndex((current) => randomQuoteIndex(current))
            }
            className="button mt-10 cursor-pointer appearance-auto border-0 text-[0.938rem] outline-none md:text-[1rem]"
          >
            Another Quote
          </button>
        </>
      ) : (
        <p className="text-body">No quotes yet.</p>
      )}
    </section>
  )
}

export default Quotes
