import { Nav as TNav } from '@/payload-types'
import { PayloadImage } from './payload-image'
import Link from 'next/link'
import { NavSlideDown } from './nav-slide-down'

export const dynamic = 'force-dynamic'

export function Nav({ nav }: { nav: TNav }) {
  return (
    <nav
      className="w-full fixed translate-x-1/2 right-1/2 z-50 flex items-center justify-between p-2 sm:p-6"
      style={{ viewTransitionName: 'site-nav' }}
    >
      <aside className="flex flex-row justify-start">
        <Link href="/">
          <PayloadImage
            // On screen on every page load
            loading="eager"
            className="hover:cursor-pointer object-contain w-auto h-10 sm:h-15 z-50 rounded-none"
            media={nav.nav.logo}
          />
        </Link>
      </aside>

      <NavSlideDown links={nav.nav.links} />
    </nav>
  )
}
