type Props = {
  className?: string
}

// Two layered waves, a turquoise one behind a golden one, like the splashes in the hero image
export function FoamWave({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className={`block h-12 w-full sm:h-20 ${className}`}>
      <path
        d="M0 40 C 180 85 330 5 540 38 C 750 70 900 10 1110 34 C 1260 52 1350 30 1440 22 L1440 90 L0 90 Z"
        className="fill-lagoon-600"
      />
      <path
        d="M0 62 C 200 30 380 88 600 60 C 820 32 980 84 1200 58 C 1320 44 1390 56 1440 50 L1440 90 L0 90 Z"
        className="fill-hop-500"
      />
      <path
        d="M0 76 C 220 60 420 92 640 76 C 860 60 1040 90 1260 74 C 1350 68 1400 72 1440 70 L1440 90 L0 90 Z"
        className="fill-stout-950"
      />
    </svg>
  )
}
