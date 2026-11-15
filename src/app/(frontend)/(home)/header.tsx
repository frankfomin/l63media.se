import { ImageAnimation } from '@/components/image-animation'
import { PayloadImage } from '@/components/payload-image'
import { Home } from '@/payload-types'

export function Header({ hero }: { hero: Home['hero'] }) {
  return (
    // pt-20 on phones: the name would otherwise sit under the fixed nav's logo and menu button
    <header className="relative min-h-[calc(100svh-2rem)]   pb-10 py-2 sm:py-10 overflow-hidden rounded-md">
      {/* Stacked on phones, where the letter-spaced words don't fit side by side; the left
          padding offsets the trailing letter spacing so each word stays visually centered */}
      <h1 className="flex flex-col items-center gap-1 sm:flex-row sm:items-start sm:justify-center sm:gap-10 pl-[0.4em] sm:pl-[0.6em] text-h3 font-semibold tracking-[0.4em] sm:tracking-[0.6em]">
        <span>{hero.title.split(' ')[0]}</span>
        <span className="sm:pt-15">{hero.title.split(' ')[1]}</span>
      </h1>
      <div className="flex justify-center items-center h-full ">
        <PayloadImage
          className="aspect-square w-[min(25rem,80vw)] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          media={hero.logo}
          // Matches the width above, so phones don't download the full-size logo
          sizes="(min-width: 500px) 400px, 80vw"
          preload
        />
      </div>
      <PayloadImage
        media={hero.bgImage}
        preload
        quality={95}
        // No objectPosition here: PayloadImage uses the focal point set in the admin, which decides
        // what stays in view when the image is cropped, e.g. on a narrow phone screen
        className="object-cover -z-50 absolute rounded-none inset-0 size-full"
      />
    </header>
  )
}
