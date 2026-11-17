'use client'

import { useRef } from 'react'
import { useGSAP, gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

// The circle grows from just below the bottom edge, like the menu's circle grows from above the
// top. 150% of the hero's diagonal-based reference length reaches the top corners even on tall
// phone screens, where the corners are furthest away
const hidden = 'circle(0% at 50% 110%)'
const revealed = 'circle(150% at 50% 110%)'

/**
 * Reveals the hero on page load with a circle growing up from the bottom, like the nav menu, then
 * fades it out as the page scrolls, so the content arriving over it feels like a transition
 */
export function HeroReveal({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Fully faded after one screen height of scrolling, the point where the content's soft top
      // edge (see content-over-hero.tsx) reaches the top of the screen. Kept with reduced motion: a
      // fade isn't movement. Opacity is cheap to animate, unlike darkening the image with a filter.
      // Only the parts marked .hero-fade (the image and the title): the logo stays fully visible
      // until the content covers it
      gsap.to('.hero-fade', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          // The hero is sticky at the top of the page; go by the page's scroll position
          start: 0,
          end: () => innerHeight,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })

      if (prefersReducedMotion()) {
        gsap.set(ref.current, { clipPath: 'none' })
        return
      }
      gsap.to(ref.current, {
        clipPath: revealed,
        duration: 1.2,
        delay: 0.1,
        ease: 'circ.inOut',
        // Drop the clip once done so it can't cut off anything (e.g. focus rings) afterwards
        onComplete: () => void gsap.set(ref.current, { clipPath: 'none' }),
      })
    },
    { scope: ref },
  )

  return (
    // Start state lives in the markup so the hero doesn't flash before hydration
    <div ref={ref} className={className} style={{ clipPath: hidden }}>
      {children}
    </div>
  )
}
