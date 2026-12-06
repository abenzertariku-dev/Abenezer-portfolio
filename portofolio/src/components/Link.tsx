import { forwardRef } from 'react'
import type { AnchorHTMLAttributes } from 'react'

export const Link = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ className, children, ...props }, ref) => (
    <a
      ref={ref}
      className={className}
      {...props}
    >
      {children}
    </a>
  )
)

Link.displayName = 'Link'
