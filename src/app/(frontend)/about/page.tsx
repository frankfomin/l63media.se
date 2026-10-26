import { PayloadImage } from '@/components/payload-image'
import config from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const payload = await getPayload({ config })
  const about = await payload.findGlobal({ slug: 'about' })

  return (
    <main className="max-w-[120rem] pt-40 w-full mx-auto px-4 flex flex-col gap-20">
      <header className="flex flex-col gap-5 min-h-screen">
        <h1 className="sm:text-display text-h1 uppercase">{about.heading}</h1>
        <PayloadImage className="max-h-[75vh] object-cover" media={about.heroPortrait} />
      </header>

      <section className="flex flex-row justify-between w-full">
        <PayloadImage className="w-1/3 object-cover" media={about.portrait} />
        <div className="w-1/2 flex flex-col gap-10">
          <p className="text-h2 font-medium">{about.bio1}</p>
          <p className="text-body">{about.bio2}</p>
        </div>
      </section>
      {/*     <p className="mt-4">{about.bio1}</p>
      <p className="mt-4">{about.bio2}</p> */}
    </main>
  )
}
