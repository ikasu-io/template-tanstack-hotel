import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import type { Room } from '@/content/rooms'
import { euro } from '@/lib/utils'
import { Photo } from './photo'

export function RoomCard({ room, index }: { room: Room; index?: number }) {
  return (
    <Link
      to="/rooms/$slug"
      params={{ slug: room.slug }}
      className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Photo name={room.image} sizes="(min-width: 768px) 45vw, 100vw" className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        {index !== undefined && (
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold tabular-nums text-granite">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-larch">{room.kicker}</p>
          <h3 className="mt-2 text-2xl leading-tight sm:text-3xl">{room.name}</h3>
        </div>
        <ArrowRight className="mt-6 size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
      </div>
      <p className="mt-3 max-w-md leading-relaxed text-stone">{room.summary}</p>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-granite">
        <span>{room.size}</span>
        <span>Sleeps {room.sleeps}</span>
        <span>from {euro(room.prices.summer)} pp</span>
      </p>
    </Link>
  )
}
