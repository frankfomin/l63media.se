'use client'

import Link from 'next/link'
import { useEffect, useState, type KeyboardEvent } from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { Project } from '@/payload-types'
import { PayloadImage } from '@/components/payload-image'
import { cn } from '@/lib/utils'

type EmblaApi = NonNullable<UseEmblaCarouselType[1]>

// Jump instead of animating when the visitor has asked for reduced motion
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Writes each slide's distance from the center to `--distance` (0 = centered, 1 = neighbour
 * or further). The scale, dimming and title fade in the markup are derived from it in CSS,
 * so they follow the finger while dragging instead of jumping when the selection changes.
 */
function updateDepth(api: EmblaApi) {
  const snaps = api.scrollSnapList()
  const progress = api.scrollProgress()
  const steps = Math.max(snaps.length - 1, 1)

  api.slideNodes().forEach((slide, i) => {
    const distance = Math.abs(snaps[i] - progress) * steps
    slide.style.setProperty('--distance', String(Math.min(distance, 1)))
    slide.style.zIndex = String(100 - Math.round(distance * 10))
  })
}

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    containScroll: false,
    startIndex: Math.floor(projects.length / 2),
  })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  useEffect(() => {
    if (!emblaApi) return
    const updateButtons = () => {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
    }
    updateButtons()
    updateDepth(emblaApi)
    emblaApi
      .on('select', updateButtons)
      .on('reInit', updateButtons)
      .on('scroll', updateDepth)
      .on('reInit', updateDepth)
      .on('slideFocus', updateDepth)
    return () => {
      emblaApi
        .off('select', updateButtons)
        .off('reInit', updateButtons)
        .off('scroll', updateDepth)
        .off('reInit', updateDepth)
        .off('slideFocus', updateDepth)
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
    // Breaks out of the page padding so side projects run off the edge of the screen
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
                style={{ scale: 'calc(1 - 0.2 * var(--distance, 0))' }}
                onClick={(e) => {
                  if (!emblaApi || emblaApi.selectedScrollSnap() === i) return
                  e.preventDefault()
                  emblaApi.scrollTo(i, reducedMotion())
                }}
              >
                <div className="relative aspect-3/4 overflow-hidden">
                  <PayloadImage
                    media={p.coverImage}
                    fill
                    sizes="(min-width: 1024px) 37vw, (min-width: 640px) 50vw, 80vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-black"
                    style={{ opacity: 'calc(0.5 * var(--distance, 0))' }}
                  />
                </div>
                <h4
                  className="mt-4 text-center"
                  style={{ opacity: 'calc(1 - 2 * var(--distance, 0))' }}
                >
                  {p.title}
                </h4>
              </Link>
            </article>
          ))}
        </div>
      </div>

      <button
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
      </button>
    </div>
  )
}

// Only shown on devices with a mouse; touch devices swipe
const arrowButton =
  'absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-opacity pointer-fine:flex disabled:pointer-events-none disabled:opacity-0'

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn('size-6', className)}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
