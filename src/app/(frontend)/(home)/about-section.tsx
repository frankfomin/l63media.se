import { PayloadImage } from '@/components/payload-image'
import { Home } from '@/payload-types'

export function AboutSection({ about }: { about: Home['about'] }) {
  return (
    <section
      className="flex flex-col gap-10 min-h-screen"
      role="region"
      aria-roledescription="about"
      aria-label="About Adam Lindsköld"
    >
      <div className="text-center flex flex-col gap-2">
        <h4 className="text-h1 uppercase">{about.heading}</h4>
        <span className="text-h4">{about.subtitle}</span>
      </div>
      <p className="text-center text-h4">{about.bio}</p>
      <div className="flex gap-10  mx-auto">
        {about.aboutImages?.map((img, i) => (
          <div className="flex-1" key={img.id}>
            <PayloadImage className="" media={img.image} />
          </div>
        ))}
      </div>
    </section>
  )
}
