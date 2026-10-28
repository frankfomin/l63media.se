'use client'

import { Button } from '@/components/button'
import { ImageAnimation } from '@/components/image-animation'
import { cn } from '@/lib/utils'
import { Video } from '@/payload-types'
import { useRef, useState } from 'react'

export function VideoPlayer({
  video,
  btsVideo,
}: {
  video: Video | undefined
  btsVideo: Video | undefined
}) {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  if (!video?.url) return null

  const play = () => {
    setPlaying(true)
    videoRef.current?.play().catch(() => {})
  }

  return (
    <ImageAnimation>
      <div
        className={cn(
          'relative mx-auto w-full overflow-hidden rounded-3xl',
          video.vertical ? 'aspect-9/16 max-w-[calc(80svh*9/16)]' : 'aspect-video',
        )}
      >
        <video
          ref={videoRef}
          src={video.url}
          controls={playing}
          playsInline
          preload="metadata"
          className={cn(
            'absolute inset-0 size-full object-cover',
            btsVideo?.url && !playing && 'opacity-0',
          )}
        />
        {!playing && (
          <>
            {btsVideo?.url && (
              <video
                src={btsVideo.url}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 size-full object-cover opacity-60"
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                size="icon-lg"
                aria-label="Spela upp video"
                className="w-20 h-20 border-2 rounded-full backdrop-blur-3xl bg-foreground/40"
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
    </ImageAnimation>
  )
}
