import { createFileRoute } from '@tanstack/react-router'

import { kitchen } from '@/content/kitchen'
import { PageHeader } from '@/components/page-header'
import { Photo } from '@/components/photo'
import { SectionLabel } from '@/components/section-label'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/kitchen')({
  head: () => seo({ ...kitchen.meta, path: '/kitchen' }),
  component: KitchenPage,
})

function KitchenPage() {
  const { meals, week, stube, producers } = kitchen
  return (
    <>
      <PageHeader label={kitchen.label} title={kitchen.title} intro={kitchen.intro} />

      <section className="frame pt-12">
        <div className="aspect-[16/8] overflow-hidden bg-muted">
          <Photo name={kitchen.image} priority />
        </div>
      </section>

      <section className="frame grid gap-10 py-20 sm:py-28 md:grid-cols-3">
        {meals.map((m, i) => (
          <article key={m.name} className="border-t border-granite/80 pt-6">
            <p className="flex items-baseline justify-between text-sm">
              <span className="tabular-nums text-larch">{String(i + 1).padStart(2, '0')}</span>
              <span className="tabular-nums text-stone">{m.time}</span>
            </p>
            <h2 className="mt-4 text-3xl">{m.name}</h2>
            <p className="mt-4 leading-relaxed text-stone">{m.text}</p>
          </article>
        ))}
      </section>

      <section className="bg-pine-deep py-20 text-paper sm:py-28">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-tight">{week.title}</h2>
            <p className="mt-4 max-w-xs text-paper/80">{week.note}</p>
          </div>
          <ol className="lg:col-span-8">
            {week.days.map((d) => (
              <li key={d.day} className="grid gap-2 border-t border-paper/20 py-5 sm:grid-cols-[9rem_1fr]">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c39a] sm:pt-1.5">{d.day}</span>
                <span className="font-display text-xl leading-snug sm:text-2xl">{d.dish}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="frame grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel>{stube.label}</SectionLabel>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.2rem)] leading-[1.08]">{stube.title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone">{stube.text}</p>
        </div>
        <div className="aspect-[3/2] overflow-hidden bg-muted lg:col-span-6 lg:col-start-7">
          <Photo name={stube.image} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>

      <section className="border-t border-border bg-paper py-20 sm:py-28">
        <div className="frame">
          <h2 className="text-[clamp(1.8rem,3vw,2.6rem)]">{producers.title}</h2>
          <table className="mt-10 w-full text-left">
            <thead className="sr-only">
              <tr><th>Producer</th><th>What</th><th>Distance</th></tr>
            </thead>
            <tbody>
              {producers.items.map((p) => (
                <tr key={p.name} className="border-t border-border align-baseline">
                  <th scope="row" className="py-5 pr-4 font-display text-xl font-normal sm:text-2xl">{p.name}</th>
                  <td className="py-5 pr-4 text-stone">{p.what}</td>
                  <td className="py-5 text-right tabular-nums">{p.distance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
