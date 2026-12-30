import { Button } from '@/components/button'
import { ImageAnimation } from '@/components/image-animation'
import { PayloadImage } from '@/components/payload-image'
import { cn } from '@/lib/utils'
import { Home } from '@/payload-types'
import Link from 'next/link'

export function AboutSection({ about }: { about: Home['about'] }) {
  return (
    <section
      className="content-column flex flex-col gap-15 sm:min-h-screen"
      role="region"
      aria-roledescription="about"
      aria-label="About Adam Lindsköld"
    >
      <div className="text-center flex flex-col">
        <h2 className="text-h1 uppercase">{about.heading}</h2>
        <span className="text-muted text-lead text-center">Adam Lindsköld</span>
      </div>
      <p className="text-center text-lead text-pretty max-w-3xl mx-auto">{about.bio}</p>
      <div className="grid gap-6 sm:grid-flow-col sm:auto-cols-fr">
        {about.aboutImages?.map((img, i) => (
          <div className="" key={img.id}>
            <ImageAnimation>
              <PayloadImage
                className={cn('w-full sm:block', i === 0 ? 'block' : 'hidden')}
                media={img.image}
              />
            </ImageAnimation>
          </div>
        ))}
      </div>
      <aside className="flex flex-row lg:justify-end justify-center">
        <Link href="/om-mig">
          <Button>
            Läs mer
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
      </aside>
    </section>
  )
}
