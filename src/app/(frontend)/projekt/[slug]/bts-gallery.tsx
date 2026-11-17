import { Masonry } from '@/components/masonry'
import { PayloadImage } from '@/components/payload-image'
import type { Project } from '@/payload-types'
import { VideoPlayer } from './video-player'

/**
 * Behind the scenes: the project's BTS images and videos in a masonry grid, like Galleriet.
 * Videos use the same player as the rest of the project page. Every tile fills its column and is
 * at most 80svh tall; taller items are cropped. Hidden when there's nothing to show
 */
export function BtsGallery({ bts }: { bts: Project['bts'] }) {
  // Relations that weren't filled in (only an ID) or whose file is gone can't be shown
  const items = (bts ?? []).filter(
    (item) => typeof item.value === 'object' && item.value !== null && item.value.url,
  )
  if (items.length === 0) return null

  return (
    <section className="max-w-[120rem] w-full mx-auto px-2 sm:px-6 flex flex-col gap-10">
      <h2 className="text-h1 uppercase">Bakom kulisserna</h2>
      <Masonry>
        {items.map((item, i) =>
          typeof item.value === 'number' ? null : item.relationTo === 'video' ? (
            <VideoPlayer key={`video-${item.value.id}-${i}`} video={item.value} fit="cover" />
          ) : (
            <PayloadImage
              key={`image-${item.value.id}-${i}`}
              media={item.value}
              sizes="(min-width: 640px) 50vw, 100vw"
              // Never taller than the screen (same cap as the videos): anything taller is
              // cropped around the focal point set in the admin, and keeps the column's width
              className="block w-full max-h-[80svh] object-contain"
            />
          ),
        )}
      </Masonry>
    </section>
  )
}
