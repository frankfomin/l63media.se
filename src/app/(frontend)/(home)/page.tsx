import { PayloadImage } from '@/components/payload-image'
import config from '@payload-config'
import Image from 'next/image'
import { getPayload } from 'payload'
import { ProjectCarousel } from './project-carousel'
import { ScrubbedVideo } from '@/components/gsap-test'
import { Header } from './header'
import { AboutSection } from './about-section'
import { Button } from '@/components/button'
import { PageTransition } from '@/components/page-transition'
import { CustomerSection } from './customer-section'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })

  const home = await payload.findGlobal({ slug: 'home', depth: 2 })
  const projects = (home?.projects?.featuredProjects ?? []).filter((p) => typeof p === 'object')
  return (
    <PageTransition>
      <main className="max-w-[120rem] w-full mx-auto px-4 flex flex-col gap-40">
        <Header hero={home.hero} />
        <section className="min-h-screen flex flex-col gap-5">
          <h2 className="text-test uppercase text-center">För skapandets skull</h2>

          <div className="flex flex-row justify-center">
            <div className="aspect-square flex-1 bg-gray-700 rounded-l-3xl" />
            <div className="aspect-square flex-1 bg-gray-500" />
            <div className="aspect-square flex-1 bg-gray-300 rounded-r-xl" />
          </div>
        </section>
        {projects.length > 0 && (
          <section className="flex flex-col gap-10">
            <h3 className="text-test uppercase text-center">Tidigare projekt</h3>
            <ProjectCarousel projects={projects} />
          </section>
        )}

        <AboutSection about={home.about} />
        <CustomerSection customers={home.customers} />
      </main>
    </PageTransition>
  )
}
