type Props = {
  page: number
  totalPages: number
  disabled?: boolean
  onChange: (page: number) => void
}

// Builds the list of page buttons, e.g. 1 … 4 5 6 … 12.
// Always shows the first and last page, plus the pages next to the current one.
function getPageItems(page: number, totalPages: number): (number | 'dots')[] {
  const pages = new Set([1, totalPages, page - 1, page, page + 1])
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b)

  const items: (number | 'dots')[] = []
  sorted.forEach((p, index) => {
    const previous = sorted[index - 1]
    if (previous !== undefined && p - previous === 2) {
      items.push(previous + 1) // only one page is hidden, so show it instead of "…"
    } else if (previous !== undefined && p - previous > 2) {
      items.push('dots')
    }
    items.push(p)
  })
  return items
}

const arrowClass =
  'rounded-full bg-stout-800 px-4 py-2 font-bold text-malt-100 ring-1 ring-white/10 transition hover:ring-hop-400 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:ring-white/10'

export function Pagination({ page, totalPages, disabled = false, onChange }: Props) {
  if (totalPages <= 1) return null

  return (
    <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Sidor">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1 || disabled} className={arrowClass}>
        ← <span className="hidden sm:inline">Föregående</span>
      </button>

      {getPageItems(page, totalPages).map((item, index) =>
        item === 'dots' ? (
          <span key={`dots-${index}`} className="px-1 font-bold text-malt-300">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            disabled={disabled}
            aria-current={item === page ? 'page' : undefined}
            className={`grid h-10 min-w-10 place-items-center rounded-full px-3 font-extrabold transition ${
              item === page
                ? 'bg-hop-400 text-stout-900 shadow-[0_0_16px_rgb(246_196_58/0.5)]'
                : 'bg-stout-800 text-malt-100 ring-1 ring-white/10 hover:ring-hop-400'
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages || disabled}
        className={arrowClass}
      >
        <span className="hidden sm:inline">Nästa</span> →
      </button>
    </nav>
  )
}
