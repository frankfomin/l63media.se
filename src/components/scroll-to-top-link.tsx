'use client'

/** Smooth-scrolls to the top; jumps instead when the visitor prefers reduced motion */
export function ScrollToTopLink({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <a
      // Still works as a plain jump to the top before JS has loaded
      href="#"
      className={className}
      onClick={(e) => {
        e.preventDefault()
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      }}
    >
      {children}
    </a>
  )
}
