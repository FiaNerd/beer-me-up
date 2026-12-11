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
      className="group flex flex-col overflow-hidden rounded-3xl bg-white text-left shadow-[0_4px_0_0_var(--color-malt-200)] ring-1 ring-malt-200 transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgb(46_27_15/0.35)] hover:ring-2 hover:ring-lagoon-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-lagoon-300"
    >
      <div className="relative overflow-hidden bg-linear-to-b from-hop-100 to-hop-300">
        <BeerImage
          key={beer.beerId}
          imageUrl={beer.imageUrl}
          sort={beer.sort}
          alt={beer.beerName}
          className="h-56 w-full transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-malt-900/85 px-3 py-1 text-xs font-extrabold text-hop-300 backdrop-blur-sm">
          {formatAbv(beer.abv)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="self-start rounded-full bg-lagoon-100 px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wide text-lagoon-700">
          {beer.sort}
        </span>
        <h3 className="mt-2 font-heading text-xl leading-snug text-malt-900 transition group-hover:text-lagoon-700">
          {beer.beerName}
        </h3>
        <p className="text-sm font-semibold text-malt-500">
          {beer.breweryName} · {beer.country}
        </p>

        <div className="mt-auto flex items-center gap-2 border-t border-dashed border-malt-200 pt-4 text-sm">
          {beer.averageStars !== null ? (
            <>
              <Stars value={beer.averageStars} size="text-lg" />
              <span className="rounded-md bg-hop-200 px-1.5 font-extrabold text-malt-900">
                {beer.averageStars.toLocaleString('sv-SE')}
              </span>
              <span className="text-malt-300">({beer.totalRatings} betyg)</span>
            </>
          ) : (
            <span className="font-semibold text-malt-300">Inga betyg än – bli först!</span>
          )}
        </div>
      </div>
    </button>
  )
}
