import { cn } from '@/lib/utils'

/** "01 — Rooms": the numbered label above a section. */
export function SectionLabel({ n, children, className }: { n?: number; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-larch', className)}>
      {n !== undefined && <span className="tabular-nums">{String(n).padStart(2, '0')}</span>}
      <span aria-hidden className="h-px w-10 bg-current opacity-50" />
      <span>{children}</span>
    </p>
  )
}
