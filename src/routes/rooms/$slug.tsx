import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { findRoom, rooms } from '@/content/rooms'
import { stay } from '@/content/stay'
import { EnquiryButton } from '@/components/enquiry-button'
import { Photo } from '@/components/photo'
import { RoomCard } from '@/components/room-card'
import { SectionLabel } from '@/components/section-label'
import { seo } from '@/lib/seo'
import { euro } from '@/lib/utils'

// One page per room type. The rooms come from src/content/rooms.ts; the
// prerenderer finds every page through the links on /rooms.
export const Route = createFileRoute('/rooms/$slug')({
  loader: ({ params }) => {
    const room = findRoom(params.slug)
    if (!room) throw notFound()
    return room
  },
  head: ({ loaderData: room }) =>
    room ? seo({ title: `${room.name} — Berghaus Kargrat`, description: room.summary, path: `/rooms/${room.slug}` }) : {},
  component: RoomPage,
})

function RoomPage() {
  const room = Route.useLoaderData()
  const others = rooms.filter((r) => r.slug !== room.slug).slice(0, 2)
  const facts = [
    ['Size', room.size],
    ['Sleeps', room.sleeps],
    ['View', room.view],
    ['In the house', room.count],
  ]

  return (
    <>
      <section className="pt-32 sm:pt-40">
        <div className="frame">
          <Link to="/rooms" className="inline-flex items-center gap-2 text-sm font-medium text-stone hover:text-granite">
            <ArrowLeft className="size-4" aria-hidden /> All rooms
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel>{room.kicker}</SectionLabel>
              <h1 className="mt-6 text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.06]">{room.name}</h1>
            </div>
            <p className="max-w-lg text-lg leading-relaxed text-stone lg:col-span-5 lg:pb-3">{room.summary}</p>
          </div>
        </div>
        <div className="frame mt-12">
          <div className="aspect-[16/9] overflow-hidden bg-muted">
            <Photo name={room.image} priority />
          </div>
        </div>
      </section>

      <section className="frame grid gap-14 py-20 sm:py-28 lg:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed lg:col-span-7">
          {room.description.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <ul className="grid gap-3 pt-4 sm:grid-cols-2">
            {room.features.map((f) => (
              <li key={f} className="border-t border-border pt-3 text-base">{f}</li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="bg-paper p-8 ring-1 ring-border lg:sticky lg:top-8">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-larch">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
            </dl>
            <table className="mt-8 w-full text-sm">
              <caption className="pb-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-larch">
                Per person and night, half board
              </caption>
              <tbody>
                {stay.seasons.map((s) => (
                  <tr key={s.key} className="border-t border-border">
                    <th scope="row" className="py-3 text-left font-normal">{s.name}</th>
                    <td className="py-3 text-right font-display text-xl tabular-nums">{euro(room.prices[s.key])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <EnquiryButton room={room.name} label={`Ask for the ${room.name}`} className="mt-8 w-full" size="lg" />
            <Link to="/stay" className="mt-4 block text-center text-sm text-stone underline underline-offset-4 hover:text-granite">
              Seasons, children and dogs
            </Link>
          </div>
        </aside>
      </section>

      <section className="frame pb-20 sm:pb-28">
        <div className="aspect-[21/9] overflow-hidden bg-muted">
          <Photo name={room.detailImage} />
        </div>
      </section>

      <section className="border-t border-border bg-paper py-20 sm:py-28">
        <div className="frame">
          <h2 className="text-[clamp(1.8rem,3vw,2.6rem)]">Other rooms</h2>
          <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-8">
            {others.map((r) => (
              <RoomCard key={r.slug} room={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
