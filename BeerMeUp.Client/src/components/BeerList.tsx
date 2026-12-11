import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { getBeers } from '../api'
import type { BeerOverview } from '../types'
import { BeerCard } from './BeerCard'

const PAGE_SIZE = 9
const SUGGESTIONS = ['Kaffe', 'Brewski', 'Sour', 'IPA', 'Choklad']

type Props = {
  onSelect: (beerId: number) => void
  // A search started from outside the list (the hero). `key` changes on every search,
  // so searching for the same word twice still triggers.
  searchRequest?: { term: string; key: number }
}

export function BeerList({ onSelect, searchRequest }: Props) {
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [beers, setBeers] = useState<BeerOverview[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)

    getBeers(search, page, PAGE_SIZE)
      .then((result) => {
        if (!ignore) setBeers(result)
      })
      .catch((err: Error) => {
        if (!ignore) setError(err.message)
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [search, page])

  useEffect(() => {
    if (searchRequest) runSearch(searchRequest.term)
  }, [searchRequest])

  function runSearch(term: string) {
    setInput(term)
    setSearch(term)
    setPage(1)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    runSearch(input)
  }

  // A full page means there may be more beers on the next page
  const hasNextPage = beers.length === PAGE_SIZE

  return (
    <section id="beers" className="scroll-mt-6">
      {/* Search */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-2xl items-center overflow-hidden rounded-full bg-white shadow-lg ring-1 ring-malt-200 focus-within:ring-2 focus-within:ring-lagoon-500"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-5 h-5 w-5 shrink-0 text-malt-300">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Sök öl, bryggeri, stil eller smak …"
          aria-label="Sök öl"
          className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-lg placeholder:text-malt-300 focus:outline-none"
        />
        <button
          type="submit"
          className="m-1.5 rounded-full bg-lagoon-500 px-6 py-2.5 font-extrabold text-white transition hover:bg-lagoon-600"
        >
          Sök
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="font-semibold text-malt-500">Prova:</span>
        {SUGGESTIONS.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => runSearch(term)}
            className="rounded-full bg-hop-200 px-3 py-1 font-bold text-malt-800 transition hover:bg-hop-300"
          >
            {term}
          </button>
        ))}
      </div>

      {/* Heading */}
      <div className="mb-6 mt-10 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-heading text-3xl text-malt-900">
          {search ? (
            <>
              Resultat för <span className="text-lagoon-600">”{search}”</span>
            </>
          ) : (
            'Alla öl'
          )}
        </h2>
        {search && (
          <button
            type="button"
            onClick={() => runSearch('')}
            className="font-bold text-lagoon-600 underline decoration-2 underline-offset-4 hover:text-lagoon-700"
          >
            Visa alla öl
          </button>
        )}
      </div>

      {error && (
        <p className="rounded-2xl bg-red-50 p-5 font-semibold text-red-700 ring-1 ring-red-200">
          Kunde inte hämta öl: {error}. Är API:t och databasen igång?
        </p>
      )}

      {loading && (
        <p className="animate-pulse py-16 text-center font-heading text-xl text-malt-500">Häller upp …</p>
      )}

      {!loading && !error && beers.length === 0 && (
        <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-malt-200">
          <p className="font-heading text-2xl text-malt-800">Tomt i glaset!</p>
          <p className="mt-1 text-malt-500">
            {search ? `Inga öl matchade ”${search}”.` : 'Inga fler öl att visa.'}
          </p>
        </div>
      )}

      {!loading && !error && beers.length > 0 && (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {beers.map((beer) => (
            <BeerCard key={beer.beerId} beer={beer} onSelect={onSelect} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Sidor">
        <button
          type="button"
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1 || loading}
          className="rounded-full bg-malt-800 px-5 py-2 font-bold text-hop-300 transition hover:bg-malt-900 disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← Föregående
        </button>
        <span className="grid h-10 min-w-10 place-items-center rounded-full bg-hop-400 px-3 font-extrabold text-malt-900">
          {page}
        </span>
        <button
          type="button"
          onClick={() => setPage((p) => p + 1)}
          disabled={!hasNextPage || loading}
          className="rounded-full bg-malt-800 px-5 py-2 font-bold text-hop-300 transition hover:bg-malt-900 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Nästa →
        </button>
      </nav>
    </section>
  )
}
