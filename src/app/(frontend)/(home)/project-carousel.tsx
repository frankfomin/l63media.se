'use client'

import Link from 'next/link'
import { useEffect, useState, type KeyboardEvent } from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { Project } from '@/payload-types'
import { PayloadImage } from '@/components/payload-image'
import { cn } from '@/lib/utils'

type EmblaApi = NonNullable<UseEmblaCarouselType[1]>

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Per step away from the active project, a card keeps this share of the previous one's size and
// visibility, so each step shrinks and dims it further: 100%, 80%, 64%, 51%… and 100%, 40%, 16%…
const SCALE_STEP = 0.8
const VISIBLE_STEP = 0.4
// Beyond this many steps the cards are practically gone; stop there
const MAX_DISTANCE = 4

function updateDepth(api: EmblaApi) {
  const snaps = api.scrollSnapList()
  const progress = api.scrollProgress()
  const steps = Math.max(snaps.length - 1, 1)

  api.slideNodes().forEach((slide, i) => {
    // Fractional while scrolling, so size and dimming change smoothly between steps
    const distance = Math.min(Math.abs(snaps[i] - progress) * steps, MAX_DISTANCE)
    slide.style.setProperty('--scale', String(SCALE_STEP ** distance))
    slide.style.setProperty('--dim', String(1 - VISIBLE_STEP ** distance))
    // Closer cards on top
    slide.style.zIndex = String(100 - Math.round(distance * 10))
  })
}

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    containScroll: false,
    startIndex: 0,
  })

  useEffect(() => {
    if (!emblaApi) return

    updateDepth(emblaApi)
    emblaApi.on('scroll', updateDepth).on('reInit', updateDepth).on('slideFocus', updateDepth)
    return () => {
      emblaApi.off('scroll', updateDepth).off('reInit', updateDepth).off('slideFocus', updateDepth)
    }
  }, [emblaApi])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      emblaApi?.scrollPrev(reducedMotion())
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      emblaApi?.scrollNext(reducedMotion())
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Tidigare projekt"
      className="relative ml-[calc(50%-50vw)] w-screen"
      onKeyDown={onKeyDown}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="isolate flex touch-pan-y touch-pinch-zoom [--card:min(80vw,56svh)] sm:[--card:min(50vw,56svh)] lg:[--card:min(37vw,56svh)]">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className="flex w-[calc(var(--card)*0.73)] min-w-0 flex-none justify-center"
            >
              <Link
                href={`/projekt/${p.slug}`}
                className="w-(--card) flex-none"
                style={{ scale: 'var(--scale, 1)' }}
                onClick={(e) => {
                  if (!emblaApi || emblaApi.selectedScrollSnap() === i) return
                  e.preventDefault()
                  emblaApi.scrollTo(i, reducedMotion())
                }}
              >
                <div className="relative aspect-3/4 overflow-hidden">
                  <PayloadImage
                    media={p.posterImage}
                    fill
                    sizes="(min-width: 1024px) 37vw, (min-width: 640px) 50vw, 80vw"
                  />
                  {/* Dims the card by covering it in the page colour instead of making it
                      transparent: cards overlap, and a see-through card would show the one
                      behind it */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-md bg-background"
                    style={{ opacity: 'var(--dim, 0)' }}
                  />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>

      {/*       <button
        type="button"
        aria-label="Föregående projekt"
        className={cn(arrowButton, 'left-4')}
        onClick={() => emblaApi?.scrollPrev(reducedMotion())}
        disabled={!canScrollPrev}
      >
        <Chevron className="rotate-180" />
      </button>
      <button
        type="button"
        aria-label="Nästa projekt"
        className={cn(arrowButton, 'right-4')}
        onClick={() => emblaApi?.scrollNext(reducedMotion())}
        disabled={!canScrollNext}
      >
        <Chevron />
      </button> */}
    </div>
  )
}
