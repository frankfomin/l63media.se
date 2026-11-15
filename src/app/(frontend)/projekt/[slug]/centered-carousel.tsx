'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

import { Carousel, CarouselContent } from '@/components/carousel'

/**
 * A carousel that sits in the middle of the screen while all its slides fit, and scrolls normally
 * once they don't. Embla always moves the first slide to the start edge, so it is switched off
 * while everything fits and the slides are centered with CSS instead.
 */
export function CenteredCarousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  // Start out as fitting: `justify-center-safe` already falls back to the start edge when the
  // slides overflow, so the server render looks right either way
  const [fits, setFits] = useState(true)

  useEffect(() => {
    const track = ref.current?.querySelector<HTMLElement>('[data-slot="carousel-content"] > div')
    if (!track) return

    // The track's own transform doesn't change its scrollWidth, so this holds while Embla scrolls
    const measure = () => setFits(track.scrollWidth <= track.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    for (const slide of track.children) observer.observe(slide)
    measure()
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <Carousel opts={{ align: 'start', active: !fits }} className="w-full">
        <CarouselContent className="px-2 sm:px-6 justify-center-safe">{children}</CarouselContent>
      </Carousel>
    </div>
  )
}
