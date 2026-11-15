import { PageTransition } from '@/components/page-transition'
import { ImageAnimation } from '@/components/image-animation'
import { PayloadImage } from '@/components/payload-image'
import { TextAnimation } from '@/components/text-animation'
import config from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const payload = await getPayload({ config })
  const about = await payload.findGlobal({ slug: 'about' })

  return (
    <PageTransition>
      <main className="max-w-[120rem] sm:pt-40 pt-20 w-full mx-auto flex flex-col gap-20">
        <header className="flex flex-col gap-5 sm:min-h-screen">
          <h1 className="sm:text-display text-h1 uppercase pl-2 sm:pl-6">{about.heading}</h1>
          <ImageAnimation>
            <PayloadImage
              loading="eager"
              quality={95}
              className="max-h-[75vh] object-cover"
              media={about.heroPortrait}
            />
          </ImageAnimation>
        </header>

        {/* Stacked on phones and tablets: side by side, the bio gets too narrow to read */}
        <section className="flex flex-col gap-10 md:flex-row md:justify-between w-full px-2 sm:px-6">
          <PayloadImage className="w-full md:w-1/3 object-cover" media={about.portrait} />
          <div className="md:w-1/2 flex flex-col gap-10">
            <TextAnimation>
              <p className="text-lead">{about.bio1}</p>
            </TextAnimation>
            <p className="text-body text-muted">{about.bio2}</p>
          </div>
        </section>
        {/*     <p className="mt-4">{about.bio1}</p>
        <p className="mt-4">{about.bio2}</p> */}
      </main>
    </PageTransition>
  )
}
