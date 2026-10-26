'use client'

import { useGSAP, gsap } from '@/lib/gsap'
import { useRef } from 'react'

export function ImageAnimation({ children }: { children: React.ReactNode }) {
  const elementRef = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      // Both ends must be polygons with the same number of points; GSAP can't tween to `none`
      gsap.to(elementRef.current, {
        clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%, 0% 0%)',
        duration: 1,
        delay: 0.1,
        ease: 'circ.inOut',
      })
    },
    { scope: elementRef },
  )

  return (
    // Start state lives in the markup so the image doesn't flash before hydration
    <div ref={elementRef} style={{ clipPath: 'polygon(100% 50%, 100% 50%, 0% 50%, 0% 50%)' }}>
      {children}
    </div>
  )
}
