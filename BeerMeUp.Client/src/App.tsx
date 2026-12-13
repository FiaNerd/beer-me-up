import { useState } from 'react'
import { BeerDetailsView } from './components/BeerDetailsView'
import { BeerList } from './components/BeerList'
import { FoamWave } from './components/FoamWave'
import { Hero } from './components/Hero'
import { TopBeers } from './components/TopBeers'
import { users } from './users'

export default function App() {
  const [selectedBeerId, setSelectedBeerId] = useState<number | null>(null)
  const [userId, setUserId] = useState(11) // NyfikenNisse has no ratings yet, good for demos
  const [searchRequest, setSearchRequest] = useState<{ term: string; key: number }>()

  const user = users.find((u) => u.id === userId) ?? users[0]

  function scrollToBeers() {
    document.getElementById('beers')?.scrollIntoView({ behavior: 'smooth' })
  }

  function searchFromHero(term: string) {
    setSearchRequest({ term, key: Date.now() })
    scrollToBeers()
  }

  // "Explore beers": reset search, filter and page, then scroll to the list
  function exploreAll() {
    setSearchRequest({ term: '', key: Date.now() })
    scrollToBeers()
  }

  // Clears the search without scrolling, so the user stays in the hero
  function clearSearch() {
    setSearchRequest({ term: '', key: Date.now() })
  }

  function goHome() {
    setSelectedBeerId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function selectBeer(beerId: number) {
    setSelectedBeerId(beerId)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Sticky top bar with a glassy blur */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-stout-900/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3">
          <button type="button" onClick={goHome} className="flex items-center gap-3 text-left hover:cursor-pointer">
            <img src="/img/glasses/ipa.svg" alt="" className="h-11 w-9 drop-shadow-[0_0_10px_rgb(246_196_58/0.5)]" />
            <span className="font-display text-2xl tracking-wide text-hop-400 md:text-3xl">Beer Me Up</span>
          </button>

                    <label className="flex items-center gap-3 rounded-full bg-stout-950/60 py-1 pl-4 pr-1 ring-1 ring-white/10">
            <span className="hidden text-sm font-semibold text-malt-300 sm:inline">Inloggad som</span>
            <div className="relative">
              <select
                value={userId}
                onChange={(event) => setUserId(Number(event.target.value))}
                className="appearance-none rounded-full bg-lagoon-500 py-1.5 pl-4 pr-9 font-extrabold text-white hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-hop-400"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id} className="bg-stout-900">
                    {u.name}
                  </option>
                ))}
              </select>
              {/* Egen pil med luft till höger */}
              <svg
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </label>

        </div>
      </header>

      {/* Hero image, only on the start page. The gradient fades it into the page. */}
      {selectedBeerId === null && (
        <div className="relative">
          <Hero onExplore={exploreAll} onSearch={searchFromHero} onClear={clearSearch} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-b from-transparent to-stout-900" />
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-14">
        {/* The list stays mounted (only hidden) so search and page are kept when going back */}
        <div className={selectedBeerId === null ? '' : 'hidden'}>
          {/* Remounts when coming back from a beer, so new ratings show up in the top list */}
          {selectedBeerId === null && <TopBeers onSelect={selectBeer} />}
          <BeerList onSelect={selectBeer} searchRequest={searchRequest} />
        </div>

        {selectedBeerId !== null && <BeerDetailsView beerId={selectedBeerId} user={user} onBack={goHome} />}
      </main>

      <footer className="mt-16">
        <FoamWave />
        <div className="bg-stout-950 py-10 text-center">
          <p className="font-display text-3xl text-hop-400">Skål! 🍻</p>
          <p className="mt-2 text-sm text-malt-300">Beer Me Up · Databasteknik, Jensen DevOps 2026</p>
          <p className="mt-1 text-xs text-malt-300/60">MySQL · C# .NET 8 · React · TypeScript · Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}
