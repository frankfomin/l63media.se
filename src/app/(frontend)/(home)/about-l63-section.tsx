import { Button } from '@/components/button'
import { ImageAnimation } from '@/components/image-animation'
import { PayloadImage } from '@/components/payload-image'
import { cn } from '@/lib/utils'
import { Home } from '@/payload-types'
import Link from 'next/link'

export function AboutL63Section({ aboutL63 }: { aboutL63: Home['aboutL63'] }) {
  return (
    <section className="content-column flex flex-col gap-15">
      <h2 className="text-center text-h1 uppercase">{aboutL63?.title}</h2>
      <div className="flex justify-between w-full">
        <div className="flex flex-col flex-1 gap-5 ">
          <p className="text-h3 font-medium max-w-3xl">{aboutL63?.description}</p>
          <p className="text-lead text-muted max-w-3xl">{aboutL63?.footer}</p>

          <div className="w-full flex justify-end">
            <PayloadImage className="w-90 h-90 object-contain" media={aboutL63?.signature} />
          </div>
        </div>
        <div className="flex-1 flex justify-end items-start ">
          <PayloadImage className="object-contain w-3/4" media={aboutL63?.image?.value} />
        </div>
      </div>
    </section>
  )
}
