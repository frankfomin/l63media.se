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
      <main className="max-w-[120rem] pt-40 w-full mx-auto px-4 flex flex-col gap-20">
        <header className="flex flex-col gap-5 min-h-screen">
          <TextAnimation>
            <h1 className="sm:text-display text-h1 uppercase">{about.heading}</h1>
          </TextAnimation>
          <ImageAnimation>
            <PayloadImage
              loading="eager"
              quality={95}
              className="max-h-[75vh] object-cover"
              media={about.heroPortrait}
            />
          </ImageAnimation>
        </header>

        <section className="flex flex-row justify-between w-full">
          <PayloadImage className="w-1/3 object-cover" media={about.portrait} />
          <div className="w-1/2 flex flex-col gap-10">
            <TextAnimation>
              <p className="text-statement">{about.bio1}</p>
            </TextAnimation>
            <p className="text-body">{about.bio2}</p>
          </div>
        </section>
        {/*     <p className="mt-4">{about.bio1}</p>
        <p className="mt-4">{about.bio2}</p> */}
      </main>
    </PageTransition>
  )
}
