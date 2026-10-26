import { Nav as TNav } from '@/payload-types'
import { PayloadImage } from './payload-image'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export function Nav({ nav }: { nav: TNav }) {
  const menuText = 'Meny'
  return (
    // Own view-transition-name keeps the nav out of the page snapshot, so it doesn't fade with pages
    <nav
      className="w-full fixed translate-x-1/2 right-1/2 z-50 flex items-center  justify-between py-6 px-8 "
      style={{ viewTransitionName: 'site-nav' }}
    >
      <aside className="flex items-center gap-1">
        <Link href="/">
          <PayloadImage
            className="aspect-square hover:cursor-pointer object-contain w-15"
            media={nav.nav.logo}
          />
        </Link>
      </aside>
      <aside className="flex flex-col items-center">
        {menuText.split('').map((c) => (
          <span key={c} className="font-display text-base leading-4 font-bold uppercase">
            {c}
          </span>
        ))}
      </aside>
    </nav>
  )
}
