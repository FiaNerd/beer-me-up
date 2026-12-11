import type { BeerOverview } from '../types'
import { formatAbv } from '../format'
import { BeerImage } from './BeerImage'
import { Stars } from './Stars'

type Props = {
  beer: BeerOverview
  onSelect: (beerId: number) => void
}

export function BeerCard({ beer, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(beer.beerId)}
      className="group flex flex-col overflow-hidden rounded-3xl bg-stout-800 text-left ring-1 ring-white/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgb(246_196_58/0.35)] hover:ring-hop-400/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-lagoon-400"
    >
      {/* Photo with a dark fade at the bottom so the badges are readable */}
      <div className="relative overflow-hidden bg-linear-to-br from-lagoon-700 via-stout-700 to-hop-600">
        <BeerImage
          key={beer.beerId}
          imageUrl={beer.imageUrl}
          sort={beer.sort}
          alt={beer.beerName}
          className="h-60 w-full transition duration-500 group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-stout-800 via-transparent to-transparent" />
        <span className="absolute right-3 top-3 rounded-full bg-hop-400 px-3 py-1 text-xs font-extrabold text-stout-900 shadow-lg">
          {formatAbv(beer.abv)}
        </span>
        <span className="absolute bottom-3 left-4 rounded-full bg-lagoon-500/90 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white backdrop-blur-sm">
          {beer.sort}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <h3 className="font-heading text-xl leading-snug text-malt-50 transition group-hover:text-hop-400">
          {beer.beerName}
        </h3>
        <p className="text-sm font-semibold text-malt-300">
          {beer.breweryName} · {beer.country}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-4 text-sm">
          {beer.averageStars !== null ? (
            <>
              <Stars value={beer.averageStars} size="text-lg" />
              <span className="font-extrabold text-hop-400">{beer.averageStars.toLocaleString('sv-SE')}</span>
              <span className="text-malt-300">({beer.totalRatings} betyg)</span>
            </>
          ) : (
            <span className="font-semibold text-lagoon-300">Inga betyg än – bli först!</span>
          )}
          <span className="ml-auto text-lg text-stout-600 transition group-hover:translate-x-1 group-hover:text-hop-400">→</span>
        </div>
      </div>
    </button>
  )
}
