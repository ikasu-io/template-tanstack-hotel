import { createFileRoute } from '@tanstack/react-router'

import { NotFound } from '@/components/not-found'

// The same page as the not-found page, at a path of its own, so the build
// can write it to 404.html (see vite.config.ts) for static hosts. No head()
// of its own: the host serves 404.html at any address, where the browser
// renders the root's not-found page, and the two must match exactly.
export const Route = createFileRoute('/404')({
  component: NotFound,
})
