import config from '@payload-config'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { PageTransition } from '@/components/page-transition'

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

  const { video, coverImage } = project

  return (
    <PageTransition>
      {/* min-h-screen: the video has no height until it loads (no stored dimensions), so without
          it the footer fills the first screen while the page fades in */}
      <main className="max-w-[120rem] w-full min-h-screen mx-auto px-4 py-10 flex flex-col gap-10">
        <h1 className="uppercase text-center">{project.title}</h1>
        {typeof video === 'object' && video.url && (
          <video
            src={video.url}
            poster={typeof coverImage === 'object' ? (coverImage.url ?? undefined) : undefined}
            controls
            playsInline
            className="w-full rounded-3xl"
          />
        )}
      </main>
    </PageTransition>
  )
}
