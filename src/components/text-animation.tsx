'use client'

import { useGSAP, gsap, SplitText } from '@/lib/gsap'
import { useRef } from 'react'

export function TextAnimation({ children }: { children: React.ReactNode }) {
  const elementRef = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      SplitText.create(elementRef.current, {
        type: 'lines,words,chars', // words keeps a word from breaking across lines
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) => {
          gsap.set(elementRef.current, { visibility: 'visible' })
          // Masks clip at the line box, cutting off descenders (g, y) and diacritics (Å).
          // A negative clip-path inset grows the visible area without affecting layout.
          gsap.set(self.masks, { overflow: 'visible', clipPath: 'inset(-0.8em)' })
          return gsap.from(self.chars, {
            yPercent: 150,
            duration: 0.5,
            ease: 'circ.out',
            stagger: { amount: 0.5 },
          })
        },
      })
    },
    { scope: elementRef },
  )

  return (
    // Hidden until split, so the unsplit text doesn't flash before hydration
    <div ref={elementRef} style={{ visibility: 'hidden' }}>
      {children}
    </div>
  )
}
