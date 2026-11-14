import { Nav as TNav } from '@/payload-types'
import { PayloadImage } from './payload-image'
import Link from 'next/link'
import { NavSlideDown } from './nav-slide-down'

export const dynamic = 'force-dynamic'

export function Nav({ nav }: { nav: TNav }) {
  return (
    <nav
      className="w-full fixed translate-x-1/2 right-1/2 z-50 flex items-center  justify-between py-6 px-8 "
      style={{ viewTransitionName: 'site-nav' }}
    >
      <aside className="flex items-center gap-1">
        <Link href="/">
          <PayloadImage
            className="aspect-square hover:cursor-pointer object-contain w-15 z-50"
            media={nav.nav.logo}
          />
        </Link>
      </aside>

      <NavSlideDown links={nav.nav.links} />
    </nav>
  )
}
