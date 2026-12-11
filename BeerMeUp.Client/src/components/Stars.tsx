type Props = {
  value: number
  size?: string
  emptyColor?: string
}

// Shows a score (1-5) as filled and empty stars
export function Stars({ value, size = 'text-base', emptyColor = 'text-malt-200' }: Props) {
  const filled = Math.round(value)
  return (
    <span className={`${size} tracking-tight`} aria-label={`${value} av 5`}>
      <span className="text-hop-500">{'★'.repeat(filled)}</span>
      <span className={emptyColor}>{'★'.repeat(5 - filled)}</span>
    </span>
  )
}
