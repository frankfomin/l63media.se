'use client'

import { gsap, useGSAP } from '@/lib/gsap'
import { useRef } from 'react'

export function ButtonTest() {
  const ref = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const grow = useRef<gsap.core.Tween>(null)

  const { contextSafe } = useGSAP(() => {
    // Reversing returns to the starting padding from px-3, wherever the hover left off
    grow.current = gsap.to(buttonRef.current, {
      paddingLeft: 20,
      paddingRight: 20,
      duration: 0.4,
      ease: 'power3.out',
      paused: true,
    })
  })

  const startAnimation = contextSafe(() => {
    gsap.to(ref.current, { xPercent: 100, duration: 0.4, ease: 'power3.out', overwrite: true })
    grow.current?.play()
  })

  const endAnimation = contextSafe(() => {
    gsap.to(ref.current, {
      xPercent: 200,
      duration: 0.4,
      ease: 'power3.in',
      overwrite: true,
      // Jump back to the left, out of sight, ready for the next hover
      onComplete: () => gsap.set(ref.current, { xPercent: 0 }),
    })
    grow.current?.reverse()
  })

  return (
    <button
      onMouseEnter={startAnimation}
      onMouseLeave={endAnimation}
      className="border rounded-3xl px-3 py-2 w-min text-nowrap overflow-hidden relative isolate"
    >
      <div
        ref={ref}
        className="bg-foreground rounded-3xl absolute inset-y-0 -left-full w-full -z-10"
      />
      <span className="mix-blend-difference">Hör av dig</span>
      <svg
        className="w-24 h-24"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          fill="#000"
          d="m19.12 13.357-2.618-1.295H5.653L4.44 13.23l-.116.112H.963l2.063-1.871L.964 9.599h3.39l1.33 1.663H16.51l2.628-1.14.159-.068.16.068 3.493 1.516-3.653 1.807zm-14.168-1.73-.982-1.228h-.934l.855.775.326.297-1.18 1.071H4zm16.098.058-1.752-.76-1.752.76 1.752.869z"
        ></path>
        <path fill="#000" d="m4.162 12.942 1.33-1.28-1.33-1.663H2l1.622 1.471L2 12.942z"></path>
      </svg>
    </button>
  )
}
