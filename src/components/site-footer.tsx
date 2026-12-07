import { Link } from '@tanstack/react-router'

import { site } from '@/content/site'
import { Contours } from './contours'
import { EnquiryButton } from './enquiry-button'

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-pine-deep text-paper">
      <Contours className="absolute -left-40 top-10 w-[60rem] max-w-none text-paper/10" />
      <div className="frame relative">
        <div className="grid gap-10 border-b border-paper/15 py-20 lg:grid-cols-12 lg:items-end">
          <p className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.08] lg:col-span-8">{site.footer.cta}</p>
          <div className="lg:col-span-4 lg:justify-self-end">
            <EnquiryButton variant="light" size="lg" />
          </div>
        </div>

        <div className="grid gap-10 py-14 text-sm sm:grid-cols-2 lg:grid-cols-12">
          <address className="not-italic leading-relaxed text-paper/80 lg:col-span-4">
            {site.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <a href={`mailto:${site.email}`} className="mt-4 inline-block text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-paper">
              {site.email}
            </a>
            <span className="mt-1 block">{site.reception}</span>
          </address>
          {site.footer.columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-paper/80">{col.title}</p>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="text-paper/80 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em]">Seasons</p>
            <p className="mt-4">{site.footer.seasons}</p>
            <p className="mt-1 tabular-nums">{site.coordinates} · {site.altitude}</p>
          </div>
        </div>

        <p aria-hidden className="select-none pb-6 font-display text-[clamp(5rem,17vw,16rem)] leading-[0.9] text-paper/90">
          {site.shortName}
        </p>
        <p className="border-t border-paper/15 py-6 text-xs leading-relaxed text-paper/75">
          {site.footer.notice}{' '}
          <a href="https://ikasu.io" className="underline underline-offset-2 hover:text-paper">Ikasu</a>.
        </p>
      </div>
    </footer>
  )
}
