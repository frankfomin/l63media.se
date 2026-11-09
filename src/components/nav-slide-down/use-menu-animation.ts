import { type RefObject, useRef } from 'react'
import { useGSAP, gsap, SplitText } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

// `each` is a fixed gap per letter; `amount` would spread a total over the word, making short
// words like "Hem" much slower than long ones
const letters = { duration: 0.35, ease: 'circ.out', stagger: { each: 0.015 } }

// Hover is a bit calmer than the opening.
// immediateRender: false, otherwise the hover's fromTo would apply its start values right away
// and undo the intro's hidden starting position
const hoverLetters = {
  duration: 0.75,
  ease: 'circ.inOut',
  stagger: { each: 0.025 },
  immediateRender: false,
}

/**
 * All GSAP for the menu. Expects these inside `navRef`:
 * `.nav-circle` (the background), and per link a `.nav-link` holding `.nav-label` and the
 * stacked copy `.nav-label-hover`.
 */
export function useMenuAnimation(navRef: RefObject<HTMLElement | null>) {
  const intro = useRef<gsap.core.Timeline>(null)
  const hovers = useRef<gsap.core.Timeline[]>([])
  const fade = useRef<gsap.core.Tween>(null)

  const { contextSafe } = useGSAP(
    () => {
      // Centering and scale are set here, not with Tailwind classes: Tailwind's translate/scale
      // utilities use separate CSS properties that would stack with GSAP's transform
      gsap.set('.nav-circle', { xPercent: -50, yPercent: -50, scale: 0 })

      const tl = gsap
        .timeline({ paused: true })
        // Hidden while closed; jumping back to the start restores it
        .set(navRef.current, { visibility: 'visible' })
        // Scaling a circle is a transform, which the GPU handles; animating clip-path repaints
        // the whole screen every frame
        .to('.nav-circle', { scale: 1, duration: 0.4, ease: 'circ.inOut' })

      gsap.utils.toArray<HTMLElement>('.nav-link').forEach((link, i) => {
        const split = SplitText.create(link.querySelector('.nav-label'), {
          type: 'lines,words,chars',
          mask: 'lines',
        })
        const hoverSplit = SplitText.create(link.querySelector('.nav-label-hover'), {
          type: 'lines,words,chars',
          mask: 'lines',
        })

        // Masks clip at the line box, cutting off descenders (g, y) and diacritics (Å).
        // Padding grows the clip area and the negative margin cancels it out in the layout,
        // without a clip-path per line
        gsap.set([...split.masks, ...hoverSplit.masks], {
          paddingBlock: '0.2em',
          marginBlock: '-0.2em',
        })
        // The copy waits below its mask until hovered
        gsap.set(hoverSplit.chars, { yPercent: 150 })

        tl.from(split.chars, { yPercent: 150, ...letters }, i === 0 ? '-=0.2' : '<0.05')

        // Hover: the label leaves upwards while the copy rises in from below, same as the intro.
        // Both show the same word, so jumping back to the start once it's done is invisible and
        // the next hover can roll again
        const hover = gsap
          .timeline({ paused: true, onComplete: () => void hover.progress(0).pause() })
          // fromTo with explicit start values: a plain .to() records wherever the letters are on
          // the first hover, which is wrong if that happens while the menu is still opening
          .fromTo(split.chars, { yPercent: 0 }, { yPercent: -150, ...hoverLetters })
          .fromTo(hoverSplit.chars, { yPercent: 150 }, { yPercent: 0, ...hoverLetters }, 0)
        hovers.current[i] = hover
      })

      intro.current = tl
    },
    { scope: navRef },
  )

  // contextSafe: the fade is created on click, after useGSAP has run, so it has to be registered
  // to get cleaned up on unmount
  const playOpen = contextSafe(() => {
    // Stops a fade-out that's still running if the menu is reopened quickly. Not
    // killTweensOf(nav): that would also delete the timeline's own set() on the nav
    fade.current?.kill()
    gsap.set(navRef.current, { opacity: 1 })
    // Reduced motion: jump straight to the open state
    if (prefersReducedMotion()) intro.current?.progress(1).pause()
    else intro.current?.play(0)
  })

  const playClose = contextSafe(() => {
    const nav = navRef.current
    // A roll still running would leave the copy on screen while the menu closes
    hovers.current.forEach((hover) => hover.progress(0).pause())
    // Closing just fades out; once hidden, everything jumps back to the start for next time
    fade.current = gsap.to(nav, {
      autoAlpha: 0,
      duration: prefersReducedMotion() ? 0 : 0.3,
      onComplete: () => {
        intro.current?.pause(0)
        gsap.set(nav, { opacity: 1 })
      },
    })
  })

  // Ignored while a roll is still running, so moving the mouse in and out quickly doesn't make
  // it jump back to the start. Also skipped while the menu is opening (the roll would fight the
  // intro over the same letters) and for visitors who asked for less motion
  const rollIn = (i: number) => {
    const hover = hovers.current[i]
    if (!hover || hover.isActive() || intro.current?.isActive() || prefersReducedMotion()) return
    hover.play(0)
  }

  return { playOpen, playClose, rollIn }
}
