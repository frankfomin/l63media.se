import { Carousel, CarouselContent, CarouselItem } from '@/components/carousel'
import { Video } from '@/payload-types'
import { VideoPlayer } from './video-player'
import { isVertical } from '@/lib/video'
import { cn } from '@/lib/utils'

export function MainVideoGallery({ videos }: { videos: Video[] }) {
  return (
    <section className={cn('flex flex-col gap-10', videos.length === 1 ? 'px-6' : '')}>
      {videos.length > 1 ? (
        <Carousel
          opts={{
            align: videos.length === 1 ? 'center' : 'start',
          }}
          className="w-full"
        >
          <CarouselContent className="px-6 ">
            {videos.map((v) => (
              <CarouselItem
                key={v.id}
                className={
                  isVertical(v)
                    ? 'basis-3/4 lg:basis-1/3 xl:basis-1/4'
                    : 'basis-5/6 lg:basis-1/2 xl:basis-1/3 '
                }
              >
                <div className="flex">
                  <VideoPlayer
                    btsVideo={typeof v.preRoll !== 'number' ? (v.preRoll ?? undefined) : undefined}
                    video={v}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      ) : (
        <VideoPlayer video={videos[0]} />
      )}
    </section>
  )
}
