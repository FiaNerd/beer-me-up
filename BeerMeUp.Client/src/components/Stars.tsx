type Props = {
  value: number
  size?: string
  emptyColor?: string
}

// Shows a score (1-5) as filled and empty stars
export function Stars({ value, size = 'text-base', emptyColor = 'text-stout-600' }: Props) {
  const filled = Math.round(value)
  return (
    <span className={`${size} tracking-tight`} aria-label={`${value} av 5`}>
      <span className="text-hop-400 drop-shadow-[0_0_4px_rgb(246_196_58/0.5)]">{'★'.repeat(filled)}</span>
      <span className={emptyColor}>{'★'.repeat(5 - filled)}</span>
    </span>
  )
}
