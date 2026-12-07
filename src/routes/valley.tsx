import { createFileRoute } from '@tanstack/react-router'
import { Mountain } from 'lucide-react'

import { valley } from '@/content/valley'
import { PageHeader } from '@/components/page-header'
import { Photo } from '@/components/photo'
import { SectionLabel } from '@/components/section-label'
import { seo } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/valley')({
  head: () => seo({ ...valley.meta, path: '/valley' }),
  component: ValleyPage,
})

const levelStyle = {
  easy: 'bg-mist text-pine-deep',
  moderate: 'bg-[#f3dccb] text-[#6e3520]',
  demanding: 'bg-granite text-paper',
} as const

function ValleyPage() {
  return (
    <>
      <PageHeader label={valley.label} title={valley.title} intro={valley.intro} />

      {/* Jump to a season: plain anchors, both seasons are on the page. */}
      <nav aria-label="Seasons" className="frame flex gap-3 pt-10">
        {valley.seasons.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border border-granite/25 px-5 py-2 text-sm font-medium hover:border-granite">
            {s.name} · {s.dates}
          </a>
        ))}
      </nav>

      {valley.seasons.map((season, si) => (
        <section key={season.id} id={season.id} className="scroll-mt-8 py-20 sm:py-24">
          <div className="frame">
            <div className="relative isolate flex min-h-[28rem] items-end overflow-hidden bg-granite p-8 text-paper sm:p-12">
              <Photo name={season.image} priority={si === 0} className="absolute inset-0 -z-10" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-granite/80 to-transparent" />
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/85">{season.dates}</p>
                <h2 className="mt-3 text-[clamp(3rem,7vw,6rem)] leading-none">{season.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-paper/90">{season.text}</p>
              </div>
            </div>

            <ol className="mt-4 grid gap-px bg-border md:grid-cols-2">
              {season.outings.map((o, i) => (
                <li key={o.name} className="bg-background p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm tabular-nums text-larch">{String(i + 1).padStart(2, '0')}</span>
                    <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', levelStyle[o.level])}>{valley.levels[o.level]}</span>
                  </div>
                  <h3 className="mt-4 text-3xl">{o.name}</h3>
                  <p className="mt-2 flex items-center gap-4 text-sm tabular-nums text-stone">
                    <span>{o.time}</span>
                    <span className="inline-flex items-center gap-1"><Mountain className="size-4" aria-hidden />{o.ascent}</span>
                  </p>
                  <p className="mt-4 leading-relaxed">{o.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <section className="border-t border-border bg-paper py-20 sm:py-28">
        <div className="frame">
          <SectionLabel>{valley.house.label}</SectionLabel>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {valley.house.items.map((item) => (
              <article key={item.name}>
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <Photo name={item.image} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <h3 className="mt-6 text-3xl">{item.name}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-stone">{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-16 max-w-2xl border-l-2 border-glow pl-6 text-lg leading-relaxed">{valley.safety}</p>
        </div>
      </section>
    </>
  )
}
