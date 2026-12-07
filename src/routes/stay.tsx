import { createFileRoute } from '@tanstack/react-router'

import { rooms } from '@/content/rooms'
import { stay } from '@/content/stay'
import { EnquiryButton } from '@/components/enquiry-button'
import { PageHeader } from '@/components/page-header'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { seo } from '@/lib/seo'
import { euro } from '@/lib/utils'

export const Route = createFileRoute('/stay')({
  head: () => seo({ ...stay.meta, path: '/stay' }),
  component: StayPage,
})

function StayPage() {
  const { seasons, booking, arrival, faq } = stay
  return (
    <>
      <PageHeader label={stay.label} title={stay.title} intro={stay.intro} />

      {/* Prices: rooms down, seasons across */}
      <section className="frame py-20 sm:py-28">
        {/* Phones: one block per room */}
        <ul className="grid gap-8 md:hidden">
          {rooms.map((r) => (
            <li key={r.slug} className="border-t border-border pt-5">
              <p className="font-medium">{r.name} <span className="ml-1 text-sm font-normal text-stone">{r.size} · sleeps {r.sleeps}</span></p>
              <dl className="mt-3 grid gap-2">
                {seasons.map((s) => (
                  <div key={s.key} className="flex items-baseline justify-between gap-4">
                    <dt className="text-sm text-stone">{s.name}</dt>
                    <dd className="font-display text-xl tabular-nums">{euro(r.prices[s.key])}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <ul className="mt-8 space-y-1 text-sm text-stone md:hidden">
          {seasons.map((s) => (
            <li key={s.key}><span className="font-medium text-granite">{s.name}:</span> {s.dates}</li>
          ))}
        </ul>

        <div className="hidden md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="align-bottom">
                <th scope="col" className="pb-5 pr-4 text-xs font-semibold uppercase tracking-[0.18em] text-larch">Room</th>
                {seasons.map((s) => (
                  <th key={s.key} scope="col" className="pb-5 pr-4 text-right font-normal last:pr-0">
                    <span className="block font-display text-xl">{s.name}</span>
                    <span className="mt-1 block text-xs text-stone">{s.dates}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.slug} className="border-t border-border">
                  <th scope="row" className="py-5 pr-4 font-medium">
                    {r.name} <span className="ml-2 text-sm font-normal text-stone">{r.size} · sleeps {r.sleeps}</span>
                  </th>
                  {seasons.map((s) => (
                    <td key={s.key} className="py-5 pr-4 text-right font-display text-2xl tabular-nums last:pr-0">{euro(r.prices[s.key])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-stone">{stay.priceNote}</p>
      </section>

      <section className="bg-pine-deep py-20 text-paper sm:py-28">
        <div className="frame">
          <h2 className="text-[clamp(2rem,4vw,3.2rem)]">{booking.title}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {booking.steps.map((step, i) => (
              <li key={step.title} className="border-t border-paper/25 pt-6">
                <span className="font-display text-5xl text-[#e8c39a]">{i + 1}</span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-paper/85">{step.text}</p>
              </li>
            ))}
          </ol>
          <EnquiryButton variant="light" size="lg" className="mt-14" />
        </div>
      </section>

      <section id="getting-here" className="frame grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-tight lg:col-span-4">{arrival.title}</h2>
        <div className="grid gap-10 lg:col-span-8">
          {arrival.items.map((a) => (
            <article key={a.title} className="grid gap-3 border-t border-border pt-6 sm:grid-cols-[10rem_1fr]">
              <h3 className="text-2xl">{a.title}</h3>
              <p className="leading-relaxed text-stone">{a.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-paper py-20 sm:py-28">
        <div className="frame grid gap-12 lg:grid-cols-12">
          <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-tight lg:col-span-4">{faq.title}</h2>
          <Accordion type="single" collapsible className="lg:col-span-8">
            {faq.items.map((item, i) => (
              <AccordionItem key={item.q} value={`q${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  )
}
