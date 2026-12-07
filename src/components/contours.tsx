import { cn } from '@/lib/utils'

// Contour lines like on a hiking map: the house's motif. Drawn, not an
// image; it takes the text colour at low opacity.
const rings = Array.from({ length: 9 }, (_, i) => {
  const s = 1 - i * 0.1
  return `M${300 - 270 * s} ${200 + 10 * s} C${300 - 250 * s} ${200 - 150 * s}, ${300 + 90 * s} ${200 - 190 * s}, ${300 + 260 * s} ${200 - 60 * s} S${300 + 140 * s} ${200 + 190 * s}, ${300 - 40 * s} ${200 + 150 * s} S${300 - 290 * s} ${200 + 120 * s}, ${300 - 270 * s} ${200 + 10 * s}Z`
})

export function Contours({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" aria-hidden className={cn('pointer-events-none select-none', className)}>
      {rings.map((d, i) => (
        <path key={i} d={d} stroke="currentColor" strokeWidth={i % 4 === 0 ? 1.4 : 0.7} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
