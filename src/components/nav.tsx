import { Nav as TNav } from '@/payload-types'
import { PayloadImage } from './payload-image'

export const dynamic = 'force-dynamic'

export function Nav({ nav }: { nav: TNav }) {
  const menuText = 'Meny'
  return (
    <nav className="w-full fixed translate-x-1/2 right-1/2 z-50 flex items-center  justify-between py-6 px-8 ">
      <aside className="flex items-center gap-1">
        <PayloadImage className="aspect-square w-20" media={nav.nav.logo} />
      </aside>
      <aside className="flex flex-col items-center">
        {menuText.split('').map((c) => (
          <span key={c} className="font-display font-bold leading-4 uppercase">
            {c}
          </span>
        ))}
      </aside>
    </nav>
  )
}
