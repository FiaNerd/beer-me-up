import axios from 'axios'
import type { BeerDetails, BeerOverview, Review } from './types/types'

// One axios instance for the whole app.
// All calls go to /api/..., which Vite forwards to the API (see vite.config.ts).
const api = axios.create({
  baseURL: '/api',
})

// Turns API errors into a readable message, so components can show err.message.
// The API returns errors as JSON strings, e.g. "This user has already rated this beer."
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const data: unknown = error.response?.data
      if (typeof data === 'string' && data.length > 0) {
        return Promise.reject(new Error(data))
      }
      if (data && typeof data === 'object' && 'title' in data) {
        return Promise.reject(new Error(String(data.title)))
      }
      if (error.response) {
        return Promise.reject(new Error(`Något gick fel (${error.response.status})`))
      }
      return Promise.reject(new Error('Kunde inte nå API:t'))
    }
    return Promise.reject(error)
  },
)

export async function getBeers(search: string, page: number, pageSize: number) {
  const params: Record<string, string | number> = { page, pageSize }
  if (search.trim()) {
    params.search = search.trim()
  }
  const response = await api.get<BeerOverview[]>('/beers', { params })
  return response.data
}

// Total number of beers (matching the search), used to know how many pages there are
export async function getBeerCount(search: string) {
  const params: Record<string, string> = {}
  if (search.trim()) {
    params.search = search.trim()
  }
  const response = await api.get<{ total: number }>('/beers/count', { params })
  return response.data.total
}

// Top rated beers (the API only counts beers with at least 3 ratings)
export async function getTopBeers(limit = 5) {
  const response = await api.get<BeerOverview[]>('/beers/top', { params: { limit } })
  return response.data
}

export async function getBeer(beerId: number) {
  const response = await api.get<BeerDetails>(`/beers/${beerId}`)
  return response.data
}

export async function getReviews(beerId: number) {
  const response = await api.get<Review[]>(`/beers/${beerId}/reviews`, {
    params: { pageSize: 50 },
  })
  return response.data
}

export async function createRating(userId: number, beerId: number, score: number, comment: string | null) {
  const response = await api.post<{ ratingId: number }>('/ratings', {
    userId,
    beerId,
    score,
    comment,
  })
  return response.data
}

export async function updateRating(ratingId: number, userId: number, score: number, comment: string | null) {
  await api.put(`/ratings/${ratingId}`, { userId, score, comment })
}

export async function deleteRating(ratingId: number, userId: number) {
  await api.delete(`/ratings/${ratingId}`, { params: { userId } })
}
