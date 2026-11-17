import config from '@payload-config'
import { getPayload } from 'payload'
import { ProjectCarousel } from './project-carousel'
import { Header } from './header'
import { ContentOverHero } from './content-over-hero'
import { AboutSection } from './about-section'
import { Button } from '@/components/button'
import { PageTransition } from '@/components/page-transition'
import { CustomerSection } from './customer-section'
import { SocialSection } from '@/components/social-section'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })

  const home = await payload.findGlobal({ slug: 'home', depth: 2 })
  const projects = (home?.projects?.featuredProjects ?? []).filter((p) => typeof p === 'object')
  return (
    <PageTransition>
      <main className="max-w-[120rem] w-full mx-auto">
        <Header hero={home.hero} />
        <ContentOverHero>
          <section className="flex flex-col gap-5 px-2 sm:px-6">
            <h2 className="text-h1 uppercase text-center">För skapandets skull</h2>

            <div className="flex flex-row justify-center">
              <div className="aspect-square flex-1 bg-gray-700 rounded-l-3xl" />
              <div className="aspect-square flex-1 bg-gray-500" />
              <div className="aspect-square flex-1 bg-gray-300 rounded-r-xl" />
            </div>
          </section>
          {projects.length > 0 && (
            <section className="flex flex-col gap-10 w-full px-2 sm:px-6">
              <h2 className="text-h1 uppercase text-center">Tidigare projekt</h2>
              <ProjectCarousel projects={projects} />
              <div className="flex lg:justify-end justify-center w-full">
                <Link href="/alla-projekt">
                  <Button>
                    Alla projekt
                    <svg
                      className="size-23 translate-y-[0.06em]"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0.96 9.6 22 4.1"
                    >
                      <path
                        fill="currentColor"
                        d="m19.12 13.357-2.618-1.295H5.653L4.44 13.23l-.116.112H.963l2.063-1.871L.964 9.599h3.39l1.33 1.663H16.51l2.628-1.14.159-.068.16.068 3.493 1.516-3.653 1.807zm-14.168-1.73-.982-1.228h-.934l.855.775.326.297-1.18 1.071H4zm16.098.058-1.752-.76-1.752.76 1.752.869z"
                      />
                      <path
                        fill="currentColor"
                        d="m4.162 12.942 1.33-1.28-1.33-1.663H2l1.622 1.471L2 12.942z"
                      />
                    </svg>
                  </Button>
                </Link>
              </div>
            </section>
          )}
          <CustomerSection customers={home.customers} />
          <AboutSection about={home.about} />
          <SocialSection socials={home.socials} />
        </ContentOverHero>
      </main>
    </PageTransition>
  )
}
