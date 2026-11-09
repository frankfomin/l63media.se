'use client'

import { Nav } from '@/payload-types'
import { useEffect, useId, useRef, useState } from 'react'
import { NavMenuLink } from './nav-menu-link'
import { useMenuAnimation } from './use-menu-animation'
import { useMenuKeyboard } from './use-menu-keyboard'

const menuText = 'Meny'

export function NavSlideDown({ links }: { links: Nav['nav']['links'] }) {
  const navRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const navId = useId()

  const { playOpen, playClose, rollIn } = useMenuAnimation(navRef)

  const openMenu = () => {
    playOpen()
    setOpen(true)
  }

  const closeMenu = (returnFocus = true) => {
    playClose()
    setOpen(false)
    if (returnFocus) buttonRef.current?.focus()
  }

  useEffect(() => {
    if (open) navRef.current?.querySelector<HTMLElement>('.nav-link')?.focus()
  }, [open])

  useMenuKeyboard(open, {
    onEscape: () => closeMenu(),
    getFocusable: () => [
      buttonRef.current,
      ...(navRef.current?.querySelectorAll<HTMLElement>('.nav-link') ?? []),
    ],
  })

  return (
    <div>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? closeMenu() : openMenu())}
        aria-expanded={open}
        aria-controls={navId}
        // Otherwise the separate letters would be read out one by one
        aria-label={open ? 'Stäng meny' : 'Öppna meny'}
        className="relative z-50 flex flex-col items-center hover:cursor-pointer select-none"
      >
        {menuText.split('').map((c) => (
          <span
            key={c}
            aria-hidden
            className="font-display z-50 text-base leading-4 font-bold uppercase"
          >
            {c}
          </span>
        ))}
      </button>
      <nav
        ref={navRef}
        id={navId}
        aria-label="Huvudmeny"
        // Closed means out of the way right away, even while the fade-out is still running:
        // inert lets clicks through to the page behind and removes the links from Tab and screen
        // readers. visibility is handled by the animation
        inert={!open}
        style={{ visibility: 'hidden' }}
        className="absolute inset-0 h-screen w-full overflow-hidden"
      >
        <div className="nav-circle absolute left-1/2 top-[-10%] aspect-square w-[250vmax] rounded-full bg-foreground" />
        <div className="relative flex flex-col gap-5 justify-center h-full">
          {links.map((link, i) => (
            <NavMenuLink
              key={link.id}
              href={link.link}
              label={link.label}
              onClick={() => closeMenu(false)}
              onRollIn={() => rollIn(i)}
            />
          ))}
        </div>
      </nav>
    </div>
  )
}
