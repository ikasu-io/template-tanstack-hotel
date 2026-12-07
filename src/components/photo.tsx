import { images, type ImageName } from '@/content/images'
import { cn } from '@/lib/utils'

type Props = {
  name: ImageName
  className?: string
  /** The first large image of a page: loaded at once, not lazily. */
  priority?: boolean
}

export function Photo({ name, className, priority }: Props) {
  const img = images[name]
  return (
    <img
      src={img.src}
      width={img.width}
      height={img.height}
      alt={img.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={cn('block h-full w-full object-cover', className)}
    />
  )
}
