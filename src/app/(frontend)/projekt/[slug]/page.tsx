import config from '@payload-config'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { PageTransition } from '@/components/page-transition'
import { TextAnimation } from '@/components/text-animation'
import { ImageAnimation } from '@/components/image-animation'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Carousel, CarouselContent, CarouselItem } from '@/components/carousel'
import { PayloadImage } from '@/components/payload-image'
import { Project } from '@/payload-types'
import { MainMediaGallery, MainMediaItem } from './main-media-gallery'

export const dynamic = 'force-dynamic'

function parseMedia(media: Project['media']): MainMediaItem[] {
  return (media ?? []).flatMap((item): MainMediaItem[] => {
    const rel = item.media
    if (!rel || typeof rel.value !== 'object') return []
    return rel.relationTo === 'video'
      ? [{ type: 'video', video: rel.value }]
      : [{ type: 'image', image: rel.value }]
  })
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs: projects } = await payload.find({
    collection: 'projects',
    sort: 'createdAt',
    pagination: false,
    depth: 2,
  })
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]

  const otherProjects = [...projects.slice(index + 1), ...projects.slice(0, index)]

  const { media, description, services, customer, year, bgContent } = project

  const parsedMedia = parseMedia(media)
  return (
    <PageTransition>
      <main className={cn('flex flex-col gap-24 sm:gap-40')}>
        <header className="max-w-[120rem] relative w-full mx-auto overflow-hidden rounded-md">
          <ImageAnimation>
            <div className="relative">
              {bgContent.relationTo === 'video' ? (
                // On phones a landscape video is too short to hold the title and customer, and
                // would sit under the nav; it's given a portrait height and cropped instead
                <video
                  className="block w-full h-auto min-h-[75svh] object-cover sm:min-h-0 rounded-md"
                  loop
                  playsInline
                  autoPlay
                  muted
                  src={
                    typeof bgContent.value !== 'number' ? (bgContent.value.url ?? '') : undefined
                  }
                />
              ) : (
                <PayloadImage
                  media={typeof bgContent.value !== 'number' ? bgContent.value : undefined}
                  className="block w-full min-h-[75svh] max-h-screen object-cover sm:min-h-0"
                />
              )}
              <div className="absolute inset-0 bg-background opacity-60 rounded-md" />
            </div>
          </ImageAnimation>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 sm:gap-10 lg:gap-20 p-4">
            <TextAnimation>
              <h1 className={cn('uppercase sm:text-display text-h1 text-center')}>
                {project.title}
              </h1>
            </TextAnimation>
            {/* Phones: tucked into the bottom-left corner like a credit, so the title has the
                middle to itself. From sm up it sits centered under the title */}
            <div className="absolute bottom-4 left-2 border-l border-foreground/40 pl-3 text-left sm:static sm:border-0 sm:pl-0 sm:text-center">
              {customer && <p className="text-label uppercase text-muted">Kund</p>}
              <p className="text-lead uppercase font-display">
                {customer ? customer : 'Eget projekt'}
              </p>
              {year && <p className="text-label uppercase text-muted">{year}</p>}
            </div>
          </div>
        </header>
        <section className="max-w-[120rem] w-full mx-auto px-2 sm:px-6">
          <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-20 w-full">
            <div className="flex flex-col gap-2">
              <aside className="text-label text-muted uppercase">Bakgrund</aside>
              <p className="text-lead max-w-2xl">{description}</p>
            </div>
            {/* Horizontal while stacked, vertical once side by side (stretches to the row height) */}
            <div aria-hidden className="h-px w-full shrink-0 bg-muted/30 md:h-auto md:w-px" />
            <div className="flex flex-col gap-2">
              <aside className="text-label text-muted uppercase">Uppdrag</aside>
              <p className="text-lead">{services}</p>
            </div>
          </div>
        </section>
        <MainMediaGallery media={parsedMedia} />
        {otherProjects.length > 0 && (
          <section className="flex flex-col gap-10 px-2 sm:px-6">
            <h2 className="text-h1 uppercase">Mer projekt</h2>
            <Carousel opts={{ align: 'start' }} className="w-full">
              <CarouselContent>
                {otherProjects.map((p) => (
                  <CarouselItem key={p.id} className="basis-auto">
                    <Link href={`/projekt/${p.slug}`} aria-label={p.title} className="block">
                      <PayloadImage
                        media={p.posterImage}
                        sizes="(min-width: 640px) 70vh, 85vw"
                        className="w-auto h-auto max-h-[90svh] max-w-[85vw]"
                      />
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </section>
        )}
      </main>
    </PageTransition>
  )
}
