import { HeroReveal } from './hero-reveal'
import { HeroTitle } from './hero-title'
import { PayloadImage } from '@/components/payload-image'
import { Home } from '@/payload-types'

/**
 * Sticky: stays put while the rest of the page (which needs its own background, see page.tsx)
 * scrolls up over it
 */
export function Header({ hero }: { hero: Home['hero'] }) {
  return (
    <HeroReveal className="sticky top-0">
      {/* isolate: keeps the negative z-index layers below inside the header */}
      <header className="relative isolate min-h-svh pb-10 py-2 sm:py-10 overflow-hidden rounded-md">
        <HeroTitle title={hero.title} />
        <div className="flex justify-center items-center h-full ">
          <PayloadImage
            className="aspect-square w-[min(25rem,80vw)] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            media={hero.logo}
            sizes="(min-width: 500px) 400px, 80vw"
            // Visible on load, but not the main image: eager instead of a second preload, which
            // Next advises against (only one image should be preloaded)
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <PayloadImage
          media={hero.bgImage}
          // The largest thing on screen on load (LCP): fetched from the <head>, before the page body
          preload
          // Full screen width (capped by main's 120rem); without sizes it'd load at most 2400px
          // wide and the srcset couldn't pick by screen size
          sizes="(min-width: 1920px) 1920px, 100vw"
          quality={95}
          className="hero-fade object-cover -z-50 absolute rounded-none inset-0 size-full"
        />
      </header>
    </HeroReveal>
  )
}
