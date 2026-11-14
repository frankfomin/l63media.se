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
import { Video } from '@/payload-types'
import { MainVideoGallery } from './main-video-gallery'

export const dynamic = 'force-dynamic'

function parseVideos(
  videos:
    | {
        video?: number | Video | null | undefined
        id?: string | null
      }[]
    | null
    | undefined,
) {
  return (videos ?? []).flatMap((item) => {
    if (typeof item.video !== 'object' || !item.video?.url) return []
    return item.video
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

  const { videos, description, services, customer, btsVideo, bgContent } = project

  const btsVideoExists = typeof btsVideo === 'object' && btsVideo?.url ? btsVideo : undefined
  const parsedVideos = parseVideos(videos)
  return (
    <PageTransition>
      <main className={cn('flex flex-col gap-40')}>
        <div className="p-4">
          <header className="max-w-[120rem] relative w-full mx-auto overflow-hidden rounded-md">
            <ImageAnimation>
              <div className="relative">
                {bgContent.relationTo === 'video' ? (
                  <video
                    className="block w-full h-auto rounded-md"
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
                    className="block w-full max-h-screen object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-foreground opacity-60 rounded-md" />
              </div>
            </ImageAnimation>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 sm:gap-10 lg:gap-20 p-4">
              <TextAnimation>
                <h1 className={cn('uppercase sm:text-display text-h1 text-center')}>
                  {project.title}
                </h1>
              </TextAnimation>
              <div className="text-center">
                {customer && <p className="text-body uppercase text-sm text-background/80">Kund</p>}
                <p className="text-lead uppercase font-display">
                  {customer ? customer : 'Eget projekt'}
                </p>
              </div>
            </div>
          </header>
        </div>
        <section className="max-w-[120rem] w-full mx-auto px-6">
          <div className="px-8 flex justify-between w-full">
            <div className="flex flex-col gap-2">
              <aside className="text-body text-background/50 font-display uppercase">Uppdrag</aside>
              <p className="text-lead">{services}</p>
            </div>
            <div className="flex flex-col gap-2">
              <aside className="text-body text-background/50 font-display uppercase">
                Bakgrund
              </aside>

              <p className="text-lead max-w-2xl">{description}</p>
            </div>
          </div>
        </section>
        <MainVideoGallery videos={parsedVideos} />
        {otherProjects.length > 0 && (
          <section className="flex flex-col gap-10 px-4">
            <h2 className="text-h1 uppercase">Mer projekt</h2>
            <Carousel opts={{ align: 'start' }} className="w-full">
              <CarouselContent>
                {otherProjects.map((p) => (
                  <CarouselItem key={p.id} className="basis-auto">
                    <Link href={`/projekt/${p.slug}`} aria-label={p.title} className="block">
                      <PayloadImage
                        media={p.coverImage}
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
