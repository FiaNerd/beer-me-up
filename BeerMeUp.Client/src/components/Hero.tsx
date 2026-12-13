import { useState } from 'react'

type Props = {
  onExplore: () => void
  onSearch: (term: string) => void
  onClear: () => void
}

export function Hero({ onExplore, onSearch, onClear }: Props) {
  const [input, setInput] = useState('')

  // Emptying the field (typing or the little ×) brings all beers back
  function handleInputChange(value: string) {
    setInput(value)
    if (value.trim() === '') onClear()
  }

  // Explore also empties the hero's own search field
  function handleExplore() {
    setInput('')
    onExplore()
  }

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()

    onSearch(input.trim())
  }

  return (
    // @container lets sizes inside scale with the image width (cqw units)
    <section className="@container relative mx-auto w-full max-w-[1633px] overflow-hidden">
      {/* <picture> picks the mobile image on small screens and the wide image on larger ones */}
      <picture>
        <source media="(max-width: 767px)" srcSet="/img/hero/hero_mobile_800x1000px.jpg" />
        <img
          src="/img/hero/hero_desktop.jpg"
          alt="I've got beer in my tummy! Discover, rate and explore craft beers"
          className="block h-auto w-full select-none"
          draggable={false}
        />
      </picture>

      {/* Buttons placed under the text in the image, in percent so they follow the image size */}
      <div className="absolute left-[11%] top-[71%] flex flex-wrap items-center gap-[0.8em] text-[clamp(11px,3.4cqw,18px)] md:left-[7.2%] md:top-[76%] md:text-[clamp(12px,1.25cqw,22px)]">
        <button
          type="button"
          onClick={handleExplore}
          className="cursor-pointer rounded-full bg-hop-400 px-[1.4em] py-[0.75em] font-extrabold uppercase tracking-wide text-malt-900 shadow-[0_0_24px_rgba(251,180,14,0.45)] transition hover:-translate-y-0.5 hover:bg-hop-300 hover:shadow-[0_0_32px_rgba(251,180,14,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lagoon-400 hover:cursor-pointer"
        >
          Explore beers →
        </button>

        <form
          onSubmit={handleSubmit}
          className="flex w-[14em] items-center gap-[0.5em] rounded-full bg-malt-950/70 px-[1em] py-[0.75em] ring-1 ring-malt-300/60 backdrop-blur-sm transition focus-within:ring-2 focus-within:ring-lagoon-400"
        >
          <button type="submit" aria-label="Sök" className="shrink-0 cursor-pointer text-malt-200 hover:text-hop-400">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.1em] w-[1.1em]">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
          <input
            type="search"
            value={input}
            onChange={(event) => handleInputChange(event.target.value)}
            placeholder="Search beers..."
            aria-label="Sök öl"
            className="min-w-0 flex-1 bg-transparent text-malt-50 placeholder:text-malt-300 focus:outline-none"
          />
        </form>
      </div>
    </section>
  )
}
