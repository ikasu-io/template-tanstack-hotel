import { ArrowUpRight } from 'lucide-react'

import { enquiryHref, site } from '@/content/site'
import { Button, type ButtonProps } from './ui/button'

/** Opens an email to the hotel with the dates form filled in. No server involved. */
export function EnquiryButton({ room, label, ...props }: ButtonProps & { room?: string; label?: string }) {
  return (
    <Button asChild {...props}>
      <a href={enquiryHref(room)}>
        {label ?? site.bookLabel}
        <ArrowUpRight aria-hidden />
      </a>
    </Button>
  )
}
