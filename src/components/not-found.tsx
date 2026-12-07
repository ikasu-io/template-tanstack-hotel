import { Link } from '@tanstack/react-router'

import { notFoundText } from '@/content/site'
import { Button } from './ui/button'

export function NotFound() {
  return (
    <section className="frame flex min-h-[70vh] flex-col items-start justify-center pt-32 pb-20">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-larch">404</p>
      <h1 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] leading-tight">{notFoundText.title}</h1>
      <p className="mt-4 max-w-lg text-lg text-stone">{notFoundText.text}</p>
      <Button asChild className="mt-8">
        <Link to="/">{notFoundText.button}</Link>
      </Button>
    </section>
  )
}
