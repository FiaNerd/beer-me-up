import { useState } from 'react'
import { BeerDetailsView } from './components/BeerDetailsView'
import { BeerList } from './components/BeerList'
import { FoamWave } from './components/FoamWave'
import { Hero } from './components/Hero'
import { users } from './users'

// Decorative bubbles in the header: position, size, speed and delay
const BUBBLES = [
  { left: '6%', size: 8, duration: 7, delay: 0 },
  { left: '14%', size: 5, duration: 5, delay: 2 },
  { left: '23%', size: 10, duration: 9, delay: 1 },
  { left: '37%', size: 6, duration: 6, delay: 3 },
  { left: '52%', size: 9, duration: 8, delay: 0.5 },
  { left: '64%', size: 5, duration: 5.5, delay: 2.5 },
  { left: '76%', size: 11, duration: 10, delay: 1.5 },
  { left: '88%', size: 6, duration: 6.5, delay: 4 },
  { left: '95%', size: 8, duration: 7.5, delay: 0.8 },
]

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

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header: a glass of beer with rising bubbles and a foam edge */}
      <header className="relative overflow-hidden bg-linear-to-b from-malt-950 to-[#2b201a] text-malt-50">
        {BUBBLES.map((bubble, index) => (
          <span
            key={index}
            className="bubble"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
              animationDuration: `${bubble.duration}s`,
              animationDelay: `${bubble.delay}s`,
            }}
          />
        ))}

        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-5">
          <button type="button" onClick={() => setSelectedBeerId(null)} className="flex items-center gap-4 text-left">
            <img src="/img/glasses/ipa.svg" alt="" className="h-20 w-16 drop-shadow-lg" />
            <div>
              <h1 className="font-display text-4xl tracking-wide text-hop-400 drop-shadow md:text-5xl">Beer Me Up</h1>
              <p className="font-semibold text-malt-200">Hitta, betygsätt och snacka öl från Brewskival 2024</p>
            </div>
          </button>

          <label className="flex items-center gap-3 rounded-full bg-malt-950/50 py-1.5 pl-4 pr-1.5 ring-1 ring-malt-700">
            <span className="text-sm font-semibold text-malt-200">Inloggad som</span>
            <select
              value={userId}
              onChange={(event) => setUserId(Number(event.target.value))}
              className="rounded-full bg-lagoon-500 px-4 py-2 font-extrabold text-white focus:outline-none focus:ring-2 focus:ring-hop-400"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id} className="bg-malt-900">
                  {u.name}
                </option>
              ))}
            </select>
          </label>
        </div>

      </header>

      {/* Hero image, only on the start page */}
      {selectedBeerId === null && (
        <div className="bg-[#2b201a]">
          <Hero onExplore={scrollToBeers} onSearch={searchFromHero} />
        </div>
      )}
      <FoamWave className="-mt-px bg-[#2b201a] text-malt-50" />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        {/* The list stays mounted (only hidden) so search and page are kept when going back */}
        <div className={selectedBeerId === null ? '' : 'hidden'}>
          <BeerList onSelect={setSelectedBeerId} searchRequest={searchRequest} />
        </div>

        {selectedBeerId !== null && (
          <BeerDetailsView beerId={selectedBeerId} user={user} onBack={() => setSelectedBeerId(null)} />
        )}
      </main>

      <footer className="mt-12 text-malt-900">
        <FoamWave />
        <div className="bg-malt-900 py-8 text-center">
          <p className="font-display text-2xl text-hop-400">Skål! 🍻</p>
          <p className="mt-1 text-sm text-malt-300">Beer Me Up · Databasteknik, Jensen DevOps 2026</p>
        </div>
      </footer>
    </div>
  )
}
