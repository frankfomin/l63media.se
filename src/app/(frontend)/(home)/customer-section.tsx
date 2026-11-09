import { Button } from '@/components/button'
import { ImageAnimation } from '@/components/image-animation'
import { PayloadImage } from '@/components/payload-image'
import { Home } from '@/payload-types'
import Link from 'next/link'

export function CustomerSection({ customers }: { customers: Home['customers'] }) {
  return (
    <section
      className="flex flex-col gap-10 min-h-screen"
      role="region"
      aria-roledescription="Customer logos"
      aria-label="Customers of L63 media"
    >
      <h4 className="font-display text-center text-h1 uppercase">{customers.heading}</h4>
      <div className="flex flex-row gap-10 flex-wrap justify-center items-center">
        {customers.customerLogos?.map((img, i) => (
          <PayloadImage
            key={img.id}
            className="flex-1 w-20 h-20 object-contain"
            media={img.image}
          />
        ))}
      </div>
    </section>
  )
}
