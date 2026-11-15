'use client'

import { ImageAnimation } from '@/components/image-animation'
import { PayloadImage } from '@/components/payload-image'
import type { Media, Project, Video } from '@/payload-types'
import { VideoPlayer } from './video-player'
import useEmblaCarousel from 'embla-carousel-react'
import { Carousel, CarouselContent, CarouselItem } from '@/components/carousel'
import { isVertical } from '@/lib/video'

type GalleryItem = { type: 'image'; media: Media } | { type: 'video'; media: Video }

function parseGallery(gallery: Project['gallery']): GalleryItem[] {
  return (gallery ?? []).flatMap((item): GalleryItem[] => {
    if (typeof item.value !== 'object' || !item.value?.url) return []
    return item.relationTo === 'video'
      ? [{ type: 'video', media: item.value as Video }]
      : [{ type: 'image', media: item.value as Media }]
  })
}

export function ProjectGallery({ gallery }: { gallery: Project['gallery'] }) {
  const [emblaRef] = useEmblaCarousel()

  const items = parseGallery(gallery)
  if (items.length === 0) return null

  return (
    <section className="flex flex-col gap-10">
      <Carousel
        opts={{
          align: items.length === 1 ? 'center' : 'start',
        }}
        className="w-full"
      >
        <CarouselContent className="px-2 sm:px-6">
          {items.map((item) => (
            <CarouselItem
              key={item.media.id}
              className={
                isVertical(item.media)
                  ? 'basis-3/4 lg:basis-1/3 xl:flex-1'
                  : 'basis-5/6 lg:basis-1/2 xl:basis-1/3 '
              }
            >
              <div className="flex">
                {item.type === 'video' ? (
                  <VideoPlayer video={item.media} />
                ) : (
                  <PayloadImage media={item.media} className="w-full h-auto object-contain" />
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}
