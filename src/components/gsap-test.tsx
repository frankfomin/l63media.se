'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

export function ScrubbedVideo() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            // ScrollTrigger skips pin spacing when the parent is display: flex (like <main>),
            // which leaves no scroll distance to play the timeline
            pinSpacing: true,
            scrub: 1,
          },
        })
        .from('.caption', { scale: 0.6, opacity: 0, y: 40 })
    },
    { scope: ref }, // '.video' only matches inside this section, and everything is undone on unmount
  )

  return (
    <section ref={ref} className="flex h-screen items-center justify-center">
      <h1 className="caption text-h1">Hello</h1>
    </section>
  )
}
