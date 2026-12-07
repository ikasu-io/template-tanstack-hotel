import { images, type ImageName } from '@/content/images'
import { cn } from '@/lib/utils'

type Props = {
  name: ImageName
  className?: string
  /** How wide the photo is shown, so the browser picks the right file. */
  sizes?: string
  /** The first large image of a page: loaded at once, not lazily. */
  priority?: boolean
}

export function Photo({ name, className, sizes = '100vw', priority }: Props) {
  const { sources, img, alt } = images[name]
  return (
    <picture>
      {Object.entries(sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={img.src}
        width={img.w}
        height={img.h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={cn('block h-full w-full object-cover', className)}
      />
    </picture>
  )
}
