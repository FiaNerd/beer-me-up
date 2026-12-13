import { useState } from 'react'
import { createRating, updateRating } from '../api'
import type { Review, User } from '../types/types'

const MAX_COMMENT_LENGTH = 500

type Props = {
  beerId: number
  user: User
  existing: Review | null // the user's own review, if there is one
  onSaved: () => void
}

// Creates a new rating, or updates the user's existing one
export function RatingForm({ beerId, user, existing, onSaved }: Props) {
  const [score, setScore] = useState(existing?.score ?? 0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState(existing?.comment ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()

    if (score < 1) {
      setError('Välj ett betyg mellan 1 och 5.')
      return
    }

    setSaving(true)
    setError(null)
    const text = comment.trim() || null

    try {
      if (existing) {
        await updateRating(existing.ratingId, user.id, score, text)
      } else {
        await createRating(user.id, beerId, score, text)
      }
      onSaved()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  const shown = hover || score

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-linear-to-b from-stout-800 to-stout-950 p-6 text-malt-50 shadow-2xl ring-1 ring-hop-400/30">
      <h3 className="font-heading text-2xl text-hop-400">{existing ? 'Ändra ditt betyg' : 'Skål! Vad tyckte du?'}</h3>
      <p className="mb-5 text-sm text-malt-300">Betygsätter som {user.name}</p>

      <div className="mb-5 flex gap-1" role="radiogroup" aria-label="Betyg" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={score === value}
            aria-label={`${value} av 5`}
            onClick={() => setScore(value)}
            onMouseEnter={() => setHover(value)}
            className={`text-4xl leading-none transition hover:scale-125 hover:cursor-pointer ${
              value <= shown ? 'text-hop-400 drop-shadow-[0_0_6px_rgb(246_196_58/0.6)]' : 'text-stout-600'
            }`}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        maxLength={MAX_COMMENT_LENGTH}
        rows={4}
        placeholder="Beskriv ölen (frivilligt) …"
        className="w-full rounded-2xl bg-stout-950 px-4 py-3 text-malt-50 ring-1 ring-white/10 placeholder:text-malt-300 focus:outline-none focus:ring-2 focus:ring-lagoon-500"
      />
      <p className="mb-4 mt-1 text-right text-xs text-malt-300">
        {comment.length}/{MAX_COMMENT_LENGTH}
      </p>

      {error && (
        <p className="mb-4 rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-200 ring-1 ring-red-400/40">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-full bg-hop-400 py-3 font-extrabold uppercase tracking-wide text-stout-900 shadow-[0_0_24px_rgb(246_196_58/0.35)] transition hover:bg-hop-300 disabled:opacity-50 hover:cursor-pointer"
      >
        {saving ? 'Sparar …' : existing ? 'Spara ändring' : 'Skicka betyg'}
      </button>
    </form>
  )
}
