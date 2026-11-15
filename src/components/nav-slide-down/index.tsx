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
        // Padding cancelled by a negative margin: a bigger touch target without moving the label
        className="relative z-40 -m-2 p-2 flex flex-col items-center hover:cursor-pointer select-none"
      >
        {menuText.split('').map((c) => (
          <span
            key={c}
            aria-hidden
            className="font-display z-50 text-xs leading-3 sm:text-base sm:leading-4 font-bold uppercase"
          >
            {c}
          </span>
        ))}
      </button>
      <nav
        ref={navRef}
        id={navId}
        aria-label="Huvudmeny"

        inert={!open}
        style={{ visibility: 'hidden' }}
        // dvh: the links stay centered in the visible area as phone browser bars show and hide
        className="absolute inset-0 h-dvh w-full overflow-hidden z-30"
      >
        <div className="nav-circle absolute left-1/2 top-[-10%] aspect-square w-[250vmax] rounded-full bg-background" />
        <div className="relative flex flex-col justify-center items-center h-full">
          <div className="relative flex flex-col gap-5">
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
        </div>
      </nav>
    </div>
  )
}
