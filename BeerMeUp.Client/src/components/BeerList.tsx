import { useEffect, useState } from 'react'
import { getBeerCount, getBeers } from '../api'
import type { BeerOverview } from '../types/types'
import { BeerCard } from './BeerCard'
import { Pagination } from './Pagination'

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
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError(null)

    // The page of beers and the total count are fetched at the same time
    Promise.all([getBeers(search, page, PAGE_SIZE), getBeerCount(search)])
      .then(([result, count]) => {
        if (ignore) return
        setBeers(result)
        setTotal(count)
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

  // When the search field is emptied (typing or the little ×), show all beers again
  function handleInputChange(value: string) {
    setInput(value)
    if (value.trim() === '' && search !== '') {
      runSearch('')
    }
  }

  // Clicking the active suggestion again removes the filter
  function toggleSuggestion(term: string) {
    runSearch(search === term ? '' : term)
  }

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()

    runSearch(input)
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  function changePage(newPage: number) {
    setPage(newPage)
    document.getElementById('beers')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="beers" className="scroll-mt-24">
      {/* Section heading */}
      <div className="mb-8 text-center">
        <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-lagoon-300">Stout · Sour · IPA · Pilsner</p>
        <h2 className="mt-2 font-display text-4xl text-malt-50 md:text-5xl">
          Upptäck <span className="text-hop-400">ölen</span>
        </h2>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-2xl items-center overflow-hidden rounded-full bg-stout-800 ring-1 ring-white/10 transition focus-within:ring-2 focus-within:ring-lagoon-400"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-5 h-5 w-5 shrink-0 text-malt-300">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={input}
          onChange={(event) => handleInputChange(event.target.value)}
          placeholder="Sök öl, bryggeri, stil eller smak …"
          aria-label="Sök öl"
          className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-lg text-malt-50 placeholder:text-malt-300 focus:outline-none"
        />
        <button
          type="submit"
          className="m-1.5 rounded-full bg-hop-400 px-6 py-2.5 font-extrabold text-stout-900 transition hover:bg-hop-300 hover:cursor-pointer"
        >
          Sök
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="font-semibold text-malt-300">Prova:</span>
        {SUGGESTIONS.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => toggleSuggestion(term)}
            aria-pressed={search === term}
            className={`rounded-full px-3 py-1 font-bold ring-1 transition ${
              search === term
                ? 'bg-lagoon-500 text-white ring-lagoon-400'
                : 'bg-lagoon-500/10 text-lagoon-300 ring-lagoon-500/40 hover:bg-lagoon-500/25 hover:cursor-pointer'
            }`}
          >
            {term}
            {search === term && <span className="ml-1.5" aria-hidden="true">×</span>}
          </button>
        ))}
      </div>

      {/* Result heading */}
      <div className="mb-6 mt-12 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-3">
        <h3 className="font-heading text-2xl text-malt-50">
          {search ? (
            <>
              Resultat för <span className="text-hop-400">”{search}”</span>
            </>
          ) : (
            'Alla öl'
          )}
          {!loading && !error && <span className="ml-3 text-base font-semibold text-malt-300">{total} st</span>}
        </h3>
        {search && (
          <button
            type="button"
            onClick={() => runSearch('')}
            className="font-bold text-lagoon-300 underline decoration-2 underline-offset-4 hover:text-lagoon-100 hover:cursor-pointer"
          >
            Visa alla öl
          </button>
        )}
      </div>

      {error && (
        <p className="rounded-2xl bg-red-500/10 p-5 font-semibold text-red-200 ring-1 ring-red-400/40">
          Kunde inte hämta öl: {error}. Är API:t och databasen igång?
        </p>
      )}

      {loading && (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3" aria-label="Laddar">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-96 animate-pulse rounded-3xl bg-stout-800 ring-1 ring-white/5" />
          ))}
        </div>
      )}

      {!loading && !error && beers.length === 0 && (
        <div className="rounded-3xl bg-stout-800 p-10 text-center ring-1 ring-white/5">
          <p className="font-heading text-2xl text-hop-400">Tomt i glaset!</p>
          <p className="mt-1 text-malt-300">{search ? `Inga öl matchade ”${search}”.` : 'Inga fler öl att visa.'}</p>
        </div>
      )}

      {!loading && !error && beers.length > 0 && (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {beers.map((beer) => (
            <BeerCard key={beer.beerId} beer={beer} onSelect={onSelect} />
          ))}
        </div>
      )}

      {/* Pagination: 1 … 4 5 6 … 12 */}
      <Pagination page={page} totalPages={totalPages} disabled={loading} onChange={changePage} />
    </section>
  )
}
