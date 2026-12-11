// Small helpers for showing values the Swedish way

export function formatAbv(abv: number): string {
  return `${abv.toLocaleString('sv-SE')} %`
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('sv-SE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// Picks one of the drawn glasses in public/beers/ when a beer has no photo
export function getFallbackImage(sort: string): string {
  const s = sort.toLowerCase()
  if (s.includes('stout') || s.includes('porter')) return '/beers/dark.svg'
  if (s.includes('sour') || s.includes('weisse')) return '/beers/sour.svg'
  if (s.includes('ipa')) return '/beers/ipa.svg'
  return '/beers/pilsner.svg'
}
