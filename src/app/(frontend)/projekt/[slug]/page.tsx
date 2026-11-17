import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { getProject, getProjectLinks } from '@/lib/cms'
import { PageTransition } from '@/components/page-transition'
import { TextAnimation } from '@/components/text-animation'
import { ImageAnimation } from '@/components/image-animation'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Carousel, CarouselContent, CarouselItem } from '@/components/carousel'
import { PayloadImage } from '@/components/payload-image'
import { Project, Video } from '@/payload-types'
import { videoRatio } from '@/lib/video'
import { MainMediaGallery, MainMediaItem } from './main-media-gallery'
import { BtsGallery } from './bts-gallery'

export const dynamic = 'force-dynamic'

// The rows of the old `media` field and of each year in `mediaByYear` have the same shape
type MediaRows = Project['media'] | NonNullable<Project['mediaByYear']>[number]['media']

function parseMedia(media: MediaRows): MainMediaItem[] {
  return (media ?? []).flatMap((item): MainMediaItem[] => {
    const rel = item.media
    if (!rel || typeof rel.value !== 'object') return []
    return rel.relationTo === 'video'
      ? [{ type: 'video', video: rel.value }]
      : [{ type: 'image', image: rel.value }]
  })
}
/**
 * The video at the top of a project page. Its poster frame is shown as a regular (preloaded,
 * resized) image underneath, so something is on screen right away; the video sits on top and is
 * see-through until its first frame arrives, which on phones can take a while. The poster also
 * gives the header its size up front, so nothing jumps when the video loads
 */
function BackgroundVideo({ video }: { video: Video | undefined }) {
  if (!video?.url) return null
  const poster = typeof video.poster === 'object' ? video.poster : null

  const player = (className: string) => (
    <video
      className={className}
      loop
      playsInline
      autoPlay
      muted
      preload="auto"
      src={video.url!}
      style={{ aspectRatio: videoRatio(video) }}
    />
  )

  if (!poster) {
    return player('block w-full h-auto min-h-[75svh] object-cover sm:min-h-0 rounded-md')
  }

  return (
    <>
      <PayloadImage
        media={poster}
        // The largest thing on screen on load (LCP)
        preload
        sizes="(min-width: 1920px) 1920px, 100vw"
        className="block w-full min-h-[75svh] object-cover sm:min-h-0"
      />
      {player('absolute inset-0 size-full object-cover rounded-md')}
    </>
  )
}

type Params = Promise<{ slug: string }>

/**
 * Renders right away and streams the project in when its data arrives, so a click on a project
 * gets an immediate response instead of nothing happening until the database has answered
 */
export default function ProjectPage({ params }: { params: Params }) {
  return (
    <Suspense
      fallback={
        // Holds the header's space, so the footer doesn't flash up into view while loading
        <main aria-busy className="min-h-svh" />
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  )
}

async function ProjectContent({ params }: { params: Params }) {
  const { slug } = await params
  // This project in full, and only links (title, slug, poster) for the rest, fetched side by side
  const [project, links] = await Promise.all([getProject(slug), getProjectLinks()])
  if (!project) notFound()

  // "Mer projekt" starts with the next project and wraps around to the ones before this one
  const index = links.findIndex((p) => p.slug === slug)
  const otherProjects = [...links.slice(index + 1), ...links.slice(0, Math.max(index, 0))]

  const { media, mediaByYear, description, services, customer, year, bgContent } = project

  // Years without any media are skipped. Falls back to the old single `media` list for projects
  // that haven't been moved to years yet (it's going away; see scripts/copy-media-to-years.ts)
  const years = (mediaByYear ?? [])
    .map((group) => ({ id: group.id, year: group.year, items: parseMedia(group.media) }))
    .filter((group) => group.items.length > 0)
  const mediaGroups =
    years.length > 0 ? years : [{ id: 'media', year: year ?? '', items: parseMedia(media) }]
  // A single year needs no title: the header already shows the project's year
  const showYears = mediaGroups.length > 1
  return (
    <main className={cn('flex flex-col gap-24 sm:gap-40')}>
      <header className="max-w-[120rem] relative w-full mx-auto overflow-hidden rounded-md">
        <ImageAnimation>
          <div className="relative">
            {bgContent.relationTo === 'video' ? (
              <BackgroundVideo
                video={typeof bgContent.value !== 'number' ? bgContent.value : undefined}
              />
            ) : (
              <PayloadImage
                media={typeof bgContent.value !== 'number' ? bgContent.value : undefined}
                // The largest thing on screen on load (LCP)
                preload
                sizes="(min-width: 1920px) 1920px, 100vw"
                className="block w-full min-h-[75svh] max-h-screen object-cover sm:min-h-0"
              />
            )}
            <div className="absolute inset-0 bg-background opacity-60 rounded-md" />
          </div>
        </ImageAnimation>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 sm:gap-10 lg:gap-20 p-4">
          <TextAnimation>
            <h1 className={cn('uppercase sm:text-display text-h1 text-center')}>{project.title}</h1>
          </TextAnimation>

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
        <div className="flex flex-col gap-10 sm:flex-row-reverse sm:justify-between sm:gap-20 w-full">
          <div className="flex flex-col gap-2">
            <aside className="text-label text-muted uppercase">Bakgrund</aside>
            <p className="text-lead max-w-2xl">{description}</p>
          </div>
          <div
            aria-hidden
            className="h-px w-full shrink-0 sm:hidden block bg-muted/30 md:h-auto md:w-px"
          />
          <div className="flex flex-col gap-2">
            <aside className="text-label text-muted uppercase">Uppdrag</aside>
            <p className="text-lead">{services}</p>
          </div>
        </div>
      </section>
      {showYears ? (
        <div className="flex flex-col gap-16 sm:gap-24">
          {mediaGroups.map((group) => (
            <section key={group.id} className="flex flex-col gap-6 sm:gap-10">
              <h2 className="text-h1 uppercase px-2 sm:px-6">{group.year}</h2>
              <MainMediaGallery media={group.items} />
            </section>
          ))}
        </div>
      ) : (
        <MainMediaGallery media={mediaGroups[0].items} />
      )}
      <BtsGallery bts={project.bts} />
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
  )
}
