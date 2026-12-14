import { useCallback, useEffect, useState } from 'react'
import { deleteRating, getBeer, getReviews } from '../api'
import { formatAbv, formatDate } from '../format'
import type { BeerDetails, Review, User } from '../types/types'
import { BeerImage } from './BeerImage'
import { RatingForm } from './RatingForm'
import { Stars } from './Stars'

type Props = {
  beerId: number
  user: User
  onBack: () => void
}

export function BeerDetailsView({ beerId, user, onBack }: Props) {
  const [beer, setBeer] = useState<BeerDetails | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [error, setError] = useState<string | null>(null)

  // Fetches the beer and its reviews again, e.g. after a rating changed
  const load = useCallback(async () => {
    try {
      const [beerResult, reviewResult] = await Promise.all([getBeer(beerId), getReviews(beerId)])
      setBeer(beerResult)
      setReviews(reviewResult)
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    }
  }, [beerId])

  useEffect(() => {
    load()
  }, [load])

  async function handleDelete(review: Review) {
    if (!window.confirm('Vill du ta bort ditt betyg?')) return
    try {
      await deleteRating(review.ratingId, user.id)
      await load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  const backButton = (
    <button
      type="button"
      onClick={onBack}
      className="mb-6 inline-flex items-center gap-2 rounded-full bg-stout-800 px-4 py-2 font-bold text-lagoon-300 ring-1 ring-white/10 transition hover:text-hop-400 hover:ring-hop-400 hover:cursor-pointer"
    >
      ← Alla öl
    </button>
  )

  if (error && !beer) {
    return (
      <section>
        {backButton}
        <p className="rounded-2xl bg-red-500/10 p-5 font-semibold text-red-200 ring-1 ring-red-400/40">
          Kunde inte hämta ölen: {error}
        </p>
      </section>
    )
  }

  if (!beer) {
    return <p className="animate-pulse py-16 text-center font-heading text-xl text-malt-300">Häller upp …</p>
  }

  // The API returns user names, not ids, so the user's own review is found by name
  const ownReview = reviews.find((review) => review.userName === user.name) ?? null
  const flavours = beer.flavours.split(', ')

  return (
    <section>
      {backButton}

      {/* Beer "label" */}
      <article className="grid overflow-hidden rounded-[2rem] bg-stout-800 shadow-[0_30px_80px_-30px_rgb(31_179_166/0.45)] ring-1 ring-white/10 md:grid-cols-[2fr_3fr]">
        <div className="bg-linear-to-br from-lagoon-700 via-stout-700 to-hop-600">
          <BeerImage
            key={beer.beerId}
            imageUrl={beer.imageUrl}
            sort={beer.sort}
            alt={beer.beerName}
            className="h-80 w-full md:h-full md:min-h-96"
          />
        </div>

        <div className="flex flex-col gap-5 p-7 text-malt-50 md:p-10">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-lagoon-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
              {beer.sort}
            </span>
            <span className="rounded-full bg-hop-400 px-3 py-1 text-xs font-extrabold text-stout-900">
              {formatAbv(beer.abv)}
            </span>
          </div>

          <div>
            <h2 className="font-display text-4xl leading-tight text-hop-400 md:text-5xl">{beer.beerName}</h2>
            <p className="mt-1 text-lg font-semibold text-malt-200">
              {beer.breweryName} · {beer.country}
            </p>
          </div>

          {beer.description && <p className="text-lg leading-relaxed text-malt-100">{beer.description}</p>}

          <div className="flex flex-wrap gap-2">
            {flavours.map((flavour) => (
              <span
                key={flavour}
                className="rounded-full bg-lagoon-500/15 px-3 py-1 text-sm font-bold text-lagoon-300 ring-1 ring-lagoon-500/40"
              >
                {flavour}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
            {beer.averageStars !== null ? (
              <>
                <span className="font-display text-5xl text-hop-400">{beer.averageStars.toLocaleString('sv-SE')}</span>
                <div>
                  <Stars value={beer.averageStars} size="text-2xl" emptyColor="text-stout-600" />
                  <p className="text-sm text-malt-300">
                    {beer.totalRatings} betyg · {beer.totalReviews} recensioner
                  </p>
                </div>
              </>
            ) : (
              <span className="font-heading text-xl text-malt-200">Inga betyg än – bli först!</span>
            )}
          </div>
        </div>
      </article>

      {/* Reviews + rating form */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <h3 className="mb-5 font-heading text-3xl text-malt-50">Recensioner</h3>
          {error && (
            <p className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm font-semibold text-red-200 ring-1 ring-red-400/40">
              {error}
            </p>
          )}

          {reviews.length === 0 ? (
            <div className="rounded-3xl bg-stout-800 p-8 text-center ring-1 ring-white/5">
              <p className="font-heading text-xl text-hop-400">Ingen har smakat än</p>
              <p className="text-malt-300">Bli den första som betygsätter den här ölen!</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {reviews.map((review) => {
                const isOwn = review.ratingId === ownReview?.ratingId
                return (
                  <li
                    key={review.ratingId}
                    className={`rounded-2xl border-l-[6px] bg-stout-800 p-5 ring-1 ring-white/5 ${
                      isOwn ? 'border-lagoon-500' : 'border-hop-400'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-hop-400 font-extrabold text-stout-900">
                          {review.userName.charAt(0)}
                        </span>
                        <div>
                          <p className="font-extrabold text-malt-50">
                            {review.userName}
                            {isOwn && <span className="ml-2 text-xs font-bold text-lagoon-300">(du)</span>}
                          </p>
                          <Stars value={review.score} size="text-sm" />
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-malt-300">{formatDate(review.createdAt)}</span>
                    </div>

                    {review.comment ? (
                      <p className="mt-3 text-malt-100">”{review.comment}”</p>
                    ) : (
                      <p className="mt-3 text-sm italic text-malt-300/70">Ingen kommentar</p>
                    )}

                    {isOwn && (
                      <button
                        type="button"
                        onClick={() => handleDelete(review)}
                        className="mt-3 text-sm font-bold text-red-300 hover:text-red-200 hover:cursor-pointer"
                      >
                        Ta bort mitt betyg
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <RatingForm
            key={`${user.id}-${ownReview?.ratingId ?? 'new'}`}
            beerId={beer.beerId}
            user={user}
            existing={ownReview}
            onSaved={load}
          />
        </aside>
      </div>
    </section>
  )
}
