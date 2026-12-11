type Props = {
  className?: string
  flip?: boolean
}

// A wavy edge, like the foam on top of a beer. Its color comes from the text color.
export function FoamWave({ className = '', flip = false }: Props) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-8 w-full sm:h-12 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path
        d="M0 30 C 120 58 240 2 360 26 C 480 50 600 6 720 28 C 840 50 960 4 1080 26 C 1200 48 1320 8 1440 30 L1440 60 L0 60 Z"
        fill="currentColor"
      />
    </svg>
  )
}
