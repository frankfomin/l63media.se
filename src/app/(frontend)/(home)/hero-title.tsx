'use client'

import { useRef } from 'react'
import { useGSAP, gsap } from '@/lib/gsap'

// How far each word travels at most, as a share of the screen width
const MAX_SPREAD = 0.25
// Space kept between a word and the edge of the hero, in px
const EDGE = 16

/**
 * The hero title. While the page content scrolls up over the (sticky) hero, the two words drift
 * apart sideways, scrubbed to the scroll, so scrolling back up brings them together again.
 */
export function HeroTitle({ title }: { title: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [first, ...rest] = title.split(' ')

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const [left, right] = gsap.utils.toArray<HTMLElement>('.hero-word')
        if (!left || !right) return

        // Both words move the same distance, capped so neither leaves the hero. offsetLeft and
        // offsetWidth ignore transforms, so this measures the resting positions even mid-scroll
        const spread = () => {
          const width = (ref.current?.offsetParent as HTMLElement | null)?.clientWidth ?? innerWidth
          const roomLeft = left.offsetLeft - EDGE
          const roomRight = width - (right.offsetLeft + right.offsetWidth) - EDGE
          return Math.max(0, Math.min(innerWidth * MAX_SPREAD, roomLeft, roomRight))
        }

        gsap
          .timeline({
            scrollTrigger: {
              // The hero sits at the very top of the page and is sticky, so it can't be the
              // trigger (it never moves); go by the page's scroll position instead. Done once the
              // content has scrolled one screen height, i.e. fully covers the hero
              start: 0,
              end: () => innerHeight,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
            defaults: { ease: 'none' },
          })
          .to(left, { x: () => -spread() })
          .to(right, { x: () => spread() }, 0)
      })
    },
    { scope: ref },
  )

  return (
    <h1
      ref={ref}
      className="hero-fade flex flex-col items-center gap-1 sm:flex-row sm:items-start sm:justify-center sm:gap-10 pl-[0.4em] sm:pl-[0.6em] text-h3 font-semibold tracking-[0.4em] sm:tracking-[0.6em]"
    >
      <span className="hero-word">{first}</span>
      <span className="hero-word sm:pt-15">{rest.join(' ')}</span>
    </h1>
  )
}
