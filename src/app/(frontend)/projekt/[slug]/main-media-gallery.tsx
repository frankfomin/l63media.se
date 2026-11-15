import { CarouselItem } from '@/components/carousel'
import { CenteredCarousel } from './centered-carousel'
import { PayloadImage } from '@/components/payload-image'
import { Media, Video } from '@/payload-types'
import { VideoPlayer } from './video-player'
import { videoRatio } from '@/lib/video'
import { cn } from '@/lib/utils'

export type MainMediaItem = { type: 'video'; video: Video } | { type: 'image'; image: Media }

// Height of every slide on large screens; widths follow each item's own aspect ratio
const SLIDE_HEIGHT_SVH = 70
// The widest item may take up at most this much of the screen width
const MAX_SLIDE_WIDTH_VW = 85

const ratioOf = (item: MainMediaItem) => {
  if (item.type === 'video') return videoRatio(item.video)
  const { width, height } = item.image
  return width && height ? width / height : 3 / 2
}

function MainMedia({ item, fill }: { item: MainMediaItem; fill?: boolean }) {
  if (item.type === 'video') {
    return (
      <VideoPlayer
        btsVideo={
          typeof item.video.preRoll !== 'number' ? (item.video.preRoll ?? undefined) : undefined
        }
        video={item.video}
      />
    )
  }

  if (fill) {
    const ratio = ratioOf(item)
    return (
      <PayloadImage
        media={item.image}
        fill
        sizes={`(min-width: 640px) ${Math.round(SLIDE_HEIGHT_SVH * ratio)}vh, ${MAX_SLIDE_WIDTH_VW}vw`}
        className="object-cover"
      />
    )
  }

  return <PayloadImage media={item.image} className="block w-full h-auto object-cover" />
}

export function MainMediaGallery({ media }: { media: MainMediaItem[] }) {
  if (media.length === 0) return null

  if (media.length === 1) {
    return (
      <section className="flex flex-col gap-10 px-2 sm:px-6">
        <MainMedia item={media[0]} />
      </section>
    )
  }

  // One shared height for all slides, lowered when needed so the widest item still fits on screen
  const widest = Math.max(...media.map(ratioOf))
  const slideHeight = `min(${SLIDE_HEIGHT_SVH}svh, ${MAX_SLIDE_WIDTH_VW / widest}vw)`

  return (
    <section className={cn('flex flex-col gap-10')}>
      <CenteredCarousel>
        {media.map((item, index) => (
          <CarouselItem key={`${item.type}-${index}`} className="basis-auto">
            <div
              className="relative overflow-hidden rounded-md"
              style={{ height: slideHeight, width: `calc(${slideHeight} * ${ratioOf(item)})` }}
            >
              <MainMedia item={item} fill />
            </div>
          </CarouselItem>
        ))}
      </CenteredCarousel>
    </section>
  )
}
