import { PayloadImage } from '@/components/payload-image'
import { Home } from '@/payload-types'

export function Header({ hero }: { hero: Home['hero'] }) {
  return (
    <header className="relative min-h-screen py-10">
      <h1 className="flex flex-row justify-center gap-10 text-h3 tracking-[0.8em]">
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
        className="object-cover rounded-3xl -z-50 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-[98%]"
      />
    </header>
  )
}
