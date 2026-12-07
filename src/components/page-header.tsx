import { Contours } from './contours'
import { SectionLabel } from './section-label'

/** The top of every page but the home page: label, title, intro beside it. */
export function PageHeader({ label, title, intro }: { label: string; title: string; intro: string }) {
  return (
    <header className="relative overflow-hidden border-b border-border pt-36 pb-14 sm:pt-44 sm:pb-20">
      <Contours className="absolute -right-24 -top-10 w-[46rem] max-w-none text-larch/25" />
      <div className="frame relative grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-6 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.06]">{title}</h1>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-stone lg:col-span-5 lg:pb-2">{intro}</p>
      </div>
    </header>
  )
}
