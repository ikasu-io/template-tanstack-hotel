import { Link, useLocation } from '@tanstack/react-router'
import { Menu } from 'lucide-react'

import { site } from '@/content/site'
import { cn } from '@/lib/utils'
import { EnquiryButton } from './enquiry-button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from './ui/sheet'

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-baseline gap-3 leading-none', className)}>
      <span className="font-display text-2xl">{site.shortName}</span>
      <span className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.24em] opacity-75 sm:inline">
        Berghaus · {site.altitude}
      </span>
    </span>
  )
}

export function SiteHeader() {
  // On the home page the header lies over the photo, in light type.
  const overHero = useLocation({ select: (l) => l.pathname === '/' })

  return (
    <header className={cn('absolute inset-x-0 top-0 z-40', overHero ? 'text-paper' : 'text-granite')}>
      <div className="frame flex h-24 items-center justify-between gap-6">
        <Link to="/" aria-label={`${site.name}, home`} className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 text-sm font-medium lg:flex">
          {site.nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100 data-[status=active]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
          <EnquiryButton size="sm" variant={overHero ? 'light' : 'default'} />
        </nav>

        <Sheet>
          <SheetTrigger className="rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden">
            <Menu className="size-6" aria-hidden />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle className="font-display text-2xl font-normal">{site.shortName}</SheetTitle>
            <SheetDescription className="mt-1 text-sm text-stone">{site.tagline}</SheetDescription>
            <nav aria-label="Main" className="mt-12 flex flex-col gap-1">
              <SheetClose asChild>
                <Link to="/" className="py-2 font-display text-3xl">Home</Link>
              </SheetClose>
              {site.nav.map((item) => (
                <SheetClose asChild key={item.to}>
                  <Link to={item.to} className="py-2 font-display text-3xl data-[status=active]:text-larch">
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <EnquiryButton className="mt-auto" size="lg" />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
