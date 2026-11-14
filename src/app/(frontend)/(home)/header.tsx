import { ImageAnimation } from '@/components/image-animation'
import { PayloadImage } from '@/components/payload-image'
import { Home } from '@/payload-types'

export function Header({ hero }: { hero: Home['hero'] }) {
  return (
    // mt-4 + 2rem off the height mirrors the project hero's p-4 frame within one viewport
    <header className="relative mt-4 min-h-[calc(100svh-2rem)] py-10 overflow-hidden rounded-md">
      {/* Tracking also pads after the last letter; matching left padding keeps the name centered */}
      <h1 className="flex flex-row justify-center gap-10 pl-[0.6em] text-h3 font-semibold tracking-[0.6em]">
        <span>Adam</span>
        <span className="pt-15">Lindsköld</span>
      </h1>
      <div className="flex justify-center items-center h-full ">
        <PayloadImage
          className="aspect-square w-100 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          media={hero.logo}
          preload
        />
      </div>
      <PayloadImage
        media={hero.bgImage}
        preload
        quality={95}
        // Passed via style: PayloadImage sets an inline focal-point objectPosition that would override a class
        style={{ objectPosition: '0% 0%' }}
        className="object-cover -z-50 absolute rounded-none inset-0 size-full"
      />
    </header>
  )
}
