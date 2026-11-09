import config from '@payload-config'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { PageTransition } from '@/components/page-transition'
import { TextAnimation } from '@/components/text-animation'
import { ImageAnimation } from '@/components/image-animation'
import { Button } from '@/components/button'
import { cn } from '@/lib/utils'
import { isVertical } from '@/lib/video'
import { VideoPlayer } from './video-player'
import { ProjectGallery } from './project-gallery'
import Link from 'next/link'
import { Carousel, CarouselContent, CarouselItem } from '@/components/carousel'
import { PayloadImage } from '@/components/payload-image'

export const dynamic = 'force-dynamic'

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs: projects } = await payload.find({
    collection: 'projects',
    sort: 'createdAt',
    pagination: false,
    // 2 reaches the posters of the videos inside `video` and `gallery`
    depth: 2,
  })
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = projects[index]

  // Starts with the project after this one and wraps around, so the first card is the "next" one
  const otherProjects = [...projects.slice(index + 1), ...projects.slice(0, index)]

  const { video, coverImage, btsVideo, gallery } = project

  const btsVideoExists = typeof btsVideo === 'object' && btsVideo?.url ? btsVideo : undefined
  const videoExists = typeof video === 'object' && video.url ? video : undefined
  const vertical = videoExists ? isVertical(videoExists) : false

  return (
    <PageTransition>
      <main
        className={cn(
          'max-w-[120rem] w-full mx-auto pt-6 flex flex-col gap-40',
          !vertical && 'pt-40',
        )}
      >
        <header className="min-h-screen flex flex-col gap-5 px-4">
          <TextAnimation>
            <h1
              className={cn(
                'uppercase sm:text-display text-h1',
                vertical ? 'text-center' : 'text-left',
              )}
            >
              {project.title}
            </h1>
          </TextAnimation>
          <ImageAnimation>
            <VideoPlayer btsVideo={btsVideoExists} video={videoExists} poster={coverImage} />
          </ImageAnimation>
        </header>
        <ProjectGallery gallery={gallery} />

        {otherProjects.length > 0 && (
          <section className="flex flex-col gap-10 px-4">
            <h2 className="text-h1 uppercase">Mer projekt</h2>
            <Carousel opts={{ align: 'start' }} className="w-full">
              <CarouselContent>
                {otherProjects.map((p) => (
                  // basis-auto: each slide is as wide as its image, which is sized by the screen height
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
