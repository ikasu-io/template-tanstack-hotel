import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import { home } from '@/content/home'
import { rooms } from '@/content/rooms'
import { Contours } from '@/components/contours'
import { Photo } from '@/components/photo'
import { RoomCard } from '@/components/room-card'
import { SectionLabel } from '@/components/section-label'
import { Button } from '@/components/ui/button'
import { seo } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  head: () => seo({ ...home.meta, path: '/' }),
  component: HomePage,
})

function MoreLink({ to, children, className }: { to: '/rooms' | '/kitchen' | '/valley' | '/stay'; children: React.ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn('group inline-flex items-center gap-2 text-sm font-semibold underline decoration-current/30 underline-offset-[6px] hover:decoration-current', className)}>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  )
}

function HomePage() {
  const { hero, facts, intro, seasons, kitchen, quotes, arrival } = home
  const featured = home.rooms.featured.map((slug) => rooms.find((r) => r.slug === slug)!).filter(Boolean)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-pine-deep text-paper">
        <Photo name={hero.image} priority className="absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-granite/55 via-granite/10 to-granite/75" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-granite/70 via-granite/30 to-transparent lg:via-granite/20" />
        <div className="frame pt-40 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-paper/85">{hero.eyebrow}</p>
          <h1 className="mt-6 max-w-5xl text-[clamp(3rem,8vw,7.5rem)] leading-[1.02]">
            {hero.title}
            <br />
            <span className="text-[#f3c3a8]">{hero.titleAccent}</span>
          </h1>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-lg leading-relaxed text-paper/90">{hero.text}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="light" size="lg">
                <Link to="/rooms">{hero.primary}</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/stay">{hero.secondary}</Link>
              </Button>
            </div>
          </div>
          <dl className="mt-14 grid grid-cols-2 border-t border-paper/25 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-paper/25 py-5 pr-4 sm:border-r sm:pl-0 sm:last:border-r-0 [&:not(:first-child)]:sm:pl-6">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-3xl">{f.value}</span>
                  <span className="mt-1 block text-sm text-paper/80">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 01 Welcome */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <Contours className="absolute -right-32 top-6 w-[52rem] max-w-none text-larch/20" />
        <div className="frame relative grid gap-12 lg:grid-cols-12">
          <SectionLabel n={1} className="lg:col-span-12">{intro.label}</SectionLabel>
          <p className="font-display text-[clamp(1.8rem,3.3vw,2.9rem)] leading-[1.18] lg:col-span-8">{intro.text}</p>
          <p className="max-w-md self-end text-lg leading-relaxed text-stone lg:col-span-4">{intro.body}</p>
        </div>
      </section>

      {/* 02 Rooms */}
      <section className="border-t border-border bg-paper py-24 sm:py-32">
        <div className="frame">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel n={2}>{home.rooms.label}</SectionLabel>
              <h2 className="mt-6 max-w-2xl text-[clamp(2rem,4vw,3.4rem)] leading-[1.08]">{home.rooms.title}</h2>
            </div>
            <MoreLink to="/rooms">{home.rooms.link}</MoreLink>
          </div>
          <div className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8">
            {featured.map((room, i) => (
              <div key={room.slug} className={cn(i === 1 && 'md:mt-24')}>
                <RoomCard room={room} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Seasons */}
      <section className="py-24 sm:py-32">
        <div className="frame">
          <SectionLabel n={3}>{seasons.label}</SectionLabel>
          <h2 className="mt-6 max-w-2xl text-[clamp(2rem,4vw,3.4rem)] leading-[1.08]">{seasons.title}</h2>
          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {seasons.items.map((s) => (
              <article key={s.name} className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden bg-granite p-8 text-paper sm:p-10">
                <Photo name={s.image} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 -z-10" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-granite/85 via-granite/25 to-transparent" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/85">{s.dates}</p>
                <h3 className="mt-3 text-5xl">{s.name}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-paper/90">{s.text}</p>
              </article>
            ))}
          </div>
          <MoreLink to="/valley" className="mt-10">{seasons.link}</MoreLink>
        </div>
      </section>

      {/* 04 Kitchen */}
      <section className="bg-pine text-paper">
        <div className="frame grid items-center gap-12 py-24 sm:py-32 lg:grid-cols-12">
          <div className="aspect-[4/5] overflow-hidden lg:col-span-5">
            <Photo name={kitchen.image} sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel n={4} className="text-[#e8c39a]">{kitchen.label}</SectionLabel>
            <h2 className="mt-6 text-[clamp(2rem,4vw,3.4rem)] leading-[1.08]">{kitchen.title}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/85">{kitchen.text}</p>
            <MoreLink to="/kitchen" className="mt-10">{kitchen.link}</MoreLink>
          </div>
        </div>
      </section>

      {/* Guests */}
      <section className="py-24 sm:py-32">
        <div className="frame grid gap-12 md:grid-cols-3 md:gap-10">
          {quotes.map((q) => (
            <figure key={q.who} className="border-t border-granite/80 pt-8">
              <blockquote className="font-display text-2xl leading-snug">“{q.text}”</blockquote>
              <figcaption className="mt-6 text-sm text-stone">{q.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 05 Getting up here */}
      <section className="relative isolate overflow-hidden">
        <Photo name={arrival.image} className="absolute inset-0 -z-10" />
        <div className="frame flex min-h-[40rem] items-end py-16 lg:items-center">
          <div className="max-w-lg bg-paper p-8 sm:p-12">
            <SectionLabel n={5}>{arrival.label}</SectionLabel>
            <h2 className="mt-6 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1]">{arrival.title}</h2>
            <p className="mt-5 leading-relaxed text-stone">{arrival.text}</p>
            <MoreLink to="/stay" className="mt-8">{arrival.link}</MoreLink>
          </div>
        </div>
      </section>
    </>
  )
}
