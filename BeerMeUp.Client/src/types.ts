// Types matching the JSON returned by BeerMeUp.Api

export type BeerOverview = {
  beerId: number
  beerName: string
  sort: string
  abv: number
  description: string | null
  imageUrl: string | null
  breweryId: number
  breweryName: string
  country: string
  averageStars: number | null
  totalRatings: number
  totalReviews: number
}

export type BeerDetails = BeerOverview & {
  flavours: string
}

export type Review = {
  ratingId: number
  userName: string
  score: number
  comment: string | null
  createdAt: string
}

export type User = {
  id: number
  name: string
}
