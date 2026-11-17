import { getGallery } from '@/lib/cms'
import { Masonry } from '@/components/masonry'
import { PayloadImage } from '@/components/payload-image'
import { TextAnimation } from '@/components/text-animation'
import type { Media } from '@/payload-types'

export const dynamic = 'force-dynamic'

function isMedia(value: number | Media | null | undefined): value is Media {
  return typeof value === 'object' && value !== null
}

export default async function GalleryPage() {
  const gallery = await getGallery()

  const galleryImages = (gallery.images ?? []).map((row) => row.image).filter(isMedia)

  return (
    <main className="max-w-[120rem] pt-40 w-full mx-auto px-2 sm:px-6 flex flex-col gap-10">
      <h1 className="text-h1 sm:text-display uppercase overflow-hidden">
        <TextAnimation>{gallery.heading}</TextAnimation>
      </h1>
      <Masonry>
        {galleryImages.map((image, i) => (
          <PayloadImage
            key={`${image.id}-${i}`}
            media={image}
            // The first row (up to three columns) is on screen on load
            loading={i < 3 ? 'eager' : 'lazy'}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="block w-full h-auto"
          />
        ))}
      </Masonry>
    </main>
  )
}
