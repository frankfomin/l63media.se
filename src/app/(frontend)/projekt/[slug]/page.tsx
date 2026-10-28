import config from '@payload-config'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { PageTransition } from '@/components/page-transition'
import { TextAnimation } from '@/components/text-animation'
import { ImageAnimation } from '@/components/image-animation'
import { Button } from '@/components/button'
import { cn } from '@/lib/utils'
import { VideoPlayer } from './video-player'

export const dynamic = 'force-dynamic'

// Placeholder so carousel links resolve; the real project page gets its own design
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  const project = docs[0]
  if (!project) notFound()

  const { video, coverImage, btsVideo, otherImages, otherVideos } = project

  const btsVideoExists = typeof btsVideo === 'object' && btsVideo?.url ? btsVideo : undefined
  const videoExists = typeof video === 'object' && video.url ? video : undefined

  return (
    <PageTransition>
      <main
        className={cn(
          'max-w-[120rem] w-full mx-auto px-4 pt-6 flex flex-col gap-10',
          !videoExists?.vertical && 'pt-40',
        )}
      >
        <header className="min-h-screen flex flex-col gap-5">
          <TextAnimation>
            <h1
              className={cn(
                'uppercase sm:text-display text-h1',
                videoExists?.vertical ? 'text-center' : 'text-left',
              )}
            >
              {project.title}
            </h1>
          </TextAnimation>
          <VideoPlayer btsVideo={btsVideoExists} video={videoExists} />
        </header>
      </main>
    </PageTransition>
  )
}
