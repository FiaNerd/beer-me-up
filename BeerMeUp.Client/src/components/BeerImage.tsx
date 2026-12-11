import { useState } from 'react'
import { getFallbackImage } from '../format'

type Props = {
  imageUrl: string | null
  sort: string
  alt: string
  className?: string
}

// Shows the beer's photo. If it is missing or fails to load,
// a drawn glass for the beer style is shown instead.
export function BeerImage({ imageUrl, sort, alt, className = '' }: Props) {
  const [failed, setFailed] = useState(false)

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    )
  }

  return <img src={getFallbackImage(sort)} alt={alt} className={`object-contain p-6 ${className}`} />
}
