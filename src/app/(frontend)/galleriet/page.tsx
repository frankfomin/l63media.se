import config from '@payload-config'
import { getPayload } from 'payload'
import { PayloadImage } from '@/components/payload-image'
import { TextAnimation } from '@/components/text-animation'
import type { Media } from '@/payload-types'

export const dynamic = 'force-dynamic'

function isMedia(value: number | Media | null | undefined): value is Media {
  return typeof value === 'object' && value !== null
}

export default async function GalleryPage() {
  const payload = await getPayload({ config })
  const gallery = await payload.findGlobal({ slug: 'gallery', depth: 1 })

  const galleryImages = (gallery.images ?? []).map((row) => row.image).filter(isMedia)

  return (
    <main className="max-w-[120rem] pt-40 w-full mx-auto px-2 sm:px-6 flex flex-col gap-10">
      <h1 className="text-h1 sm:text-display uppercase overflow-hidden">
        <TextAnimation>{gallery.heading}</TextAnimation>
      </h1>
      <section className="columns-1 sm:columns-2 lg:columns-3 gap-4 supports-[display:grid-lanes]:[display:grid-lanes] supports-[display:grid-lanes]:grid-cols-1 sm:supports-[display:grid-lanes]:grid-cols-2 lg:supports-[display:grid-lanes]:grid-cols-3">
        {galleryImages.map((image, i) => (
          <PayloadImage
            key={`${image.id}-${i}`}
            media={image}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="mb-4 block w-full h-auto break-inside-avoid supports-[display:grid-lanes]:mb-0"
          />
        ))}
      </section>
    </main>
  )
}
