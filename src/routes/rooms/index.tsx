import { createFileRoute } from '@tanstack/react-router'
import { Check } from 'lucide-react'

import { rooms, roomsPage } from '@/content/rooms'
import { PageHeader } from '@/components/page-header'
import { RoomCard } from '@/components/room-card'
import { seo } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/rooms/')({
  head: () =>
    seo({
      title: 'Rooms — Berghaus Kargrat',
      description: roomsPage.intro,
      path: '/rooms',
    }),
  component: RoomsPage,
})

function RoomsPage() {
  return (
    <>
      <PageHeader label={roomsPage.label} title={roomsPage.title} intro={roomsPage.intro} />

      <section aria-labelledby="all-rooms" className="frame grid gap-x-8 gap-y-20 py-20 sm:py-28 md:grid-cols-2">
        <h2 id="all-rooms" className="sr-only">All rooms</h2>
        {rooms.map((room, i) => (
          <div key={room.slug} className={cn(i % 2 === 1 && 'md:mt-28')}>
            <RoomCard room={room} index={i} />
          </div>
        ))}
      </section>

      <section className="border-t border-border bg-paper">
        <div className="frame grid gap-10 py-20 lg:grid-cols-12">
          <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] leading-tight lg:col-span-4">{roomsPage.allIncludes.title}</h2>
          <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:col-span-8">
            {roomsPage.allIncludes.items.map((item) => (
              <li key={item} className="flex gap-3 border-t border-border pt-5 leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-larch" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
