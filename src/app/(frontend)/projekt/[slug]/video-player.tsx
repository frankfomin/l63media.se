'use client'

import { Button } from '@/components/button'
import { cn } from '@/lib/utils'
import { claimSound, isVertical, videoRatio } from '@/lib/video'
import type { Media, Video } from '@/payload-types'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia(reducedMotionQuery)
      query.addEventListener('change', onChange)
      return () => query.removeEventListener('change', onChange)
    },
    () => matchMedia(reducedMotionQuery).matches,
    () => false,
  )
}

const urlOf = (media: number | Media | null | undefined) =>
  typeof media === 'object' ? (media?.url ?? undefined) : undefined

/**
 * Loops muted while on screen (the BTS video if there is one, otherwise the video itself) and
 * restarts from the beginning with sound when the play button is clicked.
 */
export function VideoPlayer({
  video,
  btsVideo,
  poster,
  fit = 'shrink',
}: {
  video: Video | undefined
  btsVideo?: Video
  // Overrides the video's own poster, e.g. with the project's cover image
  poster?: number | Media | null
  /**
   * How a video that would be taller than the screen is kept within 80svh:
   * - `shrink`: narrower, so the whole video always shows (it may not fill the width)
   * - `cover`: keeps the full width and crops the top and bottom of the preview; switches to
   *   showing the whole video once it's playing with sound. For grids, where every tile should
   *   fill its column
   */
  fit?: 'shrink' | 'cover'
}) {
  const [playing, setPlaying] = useState(false)
  const reducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const btsRef = useRef<HTMLVideoElement>(null)

  const showBts = Boolean(btsVideo?.url) && !playing && !reducedMotion

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const preview = showBts ? btsRef.current : videoRef.current

    // preload="none" means nothing downloads until play(); start half a screen before the video
    // scrolls into view, so on a slow phone connection it's already moving when it appears.
    // Likewise "out of view" (paused) means more than half a screen away. Vertical margin only:
    // the slides beside it in a carousel shouldn't all start downloading at once
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          preview?.pause()
          // Paused rather than muted, and left paused: picking it up again is the visitor's call
          videoRef.current?.pause()
        } else if (!playing && !reducedMotion && preview) {
          preview.muted = true
          preview.play().catch(() => {})
        }
      },
      { rootMargin: '50% 0px' },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [playing, reducedMotion, showBts])

  if (!video?.url) return null

  const ratio = videoRatio(video)

  // play() has to run inside the click handler: browsers only allow sound when playback starts
  // from a user gesture
  const play = () => {
    const element = videoRef.current
    if (!element) return
    btsRef.current?.pause()
    element.currentTime = 0
    element.muted = false
    element.loop = false
    claimSound(element)
    setPlaying(true)
    element.play().catch(() => {})
  }

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full overflow-hidden rounded-md"
      style={{
        aspectRatio: ratio,
        ...(fit === 'cover'
          ? // Full width, and never taller than the screen: the height cap wins over the ratio
            { maxHeight: '80svh' }
          : // Vertical videos are capped by height so they fit the screen
            { maxWidth: isVertical(video) ? `calc(80svh * ${ratio})` : undefined }),
      }}
    >
      <video
        ref={videoRef}
        src={video.url}
        poster={urlOf(poster) ?? urlOf(video.poster)}
        controls={playing}
        muted={!playing}
        loop={!playing}
        playsInline
        preload="none"
        // Resuming from the native controls takes the sound back too
        onPlay={(e) => playing && claimSound(e.currentTarget)}
        className={cn(
          'absolute inset-0 size-full object-cover',
          // A cropped preview shows the whole video (letterboxed) once someone is watching it
          fit === 'cover' && playing && 'object-contain',
          // The browser's fullscreen styles use `contain`, but object-cover overrides them and
          // crops the video to fill the screen; letterbox it instead
          '[&:fullscreen]:object-contain [&:-webkit-full-screen]:object-contain',
          showBts && 'opacity-0',
        )}
      />
      {!playing && (
        <>
          {showBts && (
            <video
              ref={btsRef}
              src={btsVideo!.url!}
              poster={urlOf(btsVideo!.poster)}
              muted
              loop
              playsInline
              preload="none"

              className="absolute inset-0 size-full object-cover opacity-60"
            />
          )}
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              size="icon-lg"
              aria-label="Spela upp video"
              className="w-20 h-20 border-2 rounded-full backdrop-blur-3xl bg-background/40"
              onClick={play}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="size-8 stroke-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
                />
              </svg>
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
