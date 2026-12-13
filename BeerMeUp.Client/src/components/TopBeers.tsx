import { useEffect, useState } from 'react'
import { getTopBeers } from '../api'
import { formatAbv } from '../format'
import type { BeerOverview } from '../types/types'
import { BeerImage } from './BeerImage'
import { Stars } from './Stars'

type Props = {
  onSelect: (beerId: number) => void
}

// Colors for place 1, 2 and 3 (gold, silver, bronze). The rest are turquoise.
const PLACE_STYLES = [
  'bg-hop-400 text-stout-900 shadow-[0_0_20px_rgb(246_196_58/0.6)]',
  'bg-malt-100 text-stout-900',
  'bg-malt-500 text-malt-50',
]

export function TopBeers({ onSelect }: Props) {
  const [beers, setBeers] = useState<BeerOverview[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getTopBeers(5)
      .then(setBeers)
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) return null // the beer list below already shows connection errors
  if (beers.length === 0) return null

  return (
    <section className="mb-20">
      <div className="mb-8 text-center">
        <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-lagoon-300">Högst betyg just nu</p>
        <h2 className="mt-2 font-display text-4xl text-malt-50 md:text-5xl">
          Topp <span className="text-hop-400">5</span> 🏆
        </h2>
        <p className="mt-2 text-sm text-malt-300">Endast öl med minst 3 betyg räknas</p>
      </div>

      <ol className="flex flex-col gap-3">
        {beers.map((beer, index) => (
          <li key={beer.beerId}>
            <button
              type="button"
              onClick={() => onSelect(beer.beerId)}
              className={`group flex w-full items-center gap-4 rounded-2xl bg-stout-800 p-3 pr-5 text-left ring-1 transition hover:-translate-y-0.5 hover:ring-hop-400/60 md:gap-6 hover:cursor-pointer ${
                index === 0 ? 'ring-hop-400/50' : 'ring-white/5'
              }`}
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-2xl ${
                  PLACE_STYLES[index] ?? 'bg-lagoon-500 text-white'
                }`}
              >
                {index + 1}
              </span>

              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-linear-to-br from-lagoon-700 to-hop-600">
                <BeerImage imageUrl={beer.imageUrl} sort={beer.sort} alt={beer.beerName} className="h-full w-full" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-lg text-malt-50 transition group-hover:text-hop-400">
                  {beer.beerName}
                </p>
                <p className="truncate text-sm text-malt-300">
                  {beer.breweryName} · {beer.sort} · {formatAbv(beer.abv)}
                </p>
              </div>

              <div className="hidden text-right sm:block">
                <Stars value={beer.averageStars ?? 0} size="text-lg" />
                <p className="text-xs text-malt-300">{beer.totalRatings} betyg</p>
              </div>
              <span className="font-display text-3xl text-hop-400">
                {beer.averageStars?.toLocaleString('sv-SE')}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  )
}
