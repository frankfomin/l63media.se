// The page content below the hero, which scrolls up over the sticky hero (see header.tsx).
//
// Its background starts transparent and fades into the page colour over its top --fade, with a blur
// that gets stronger towards the solid part, so the content arrives without a visible edge. The
// fade is longer than the top padding and runs on behind the first heading, like text over the
// fading image. Nothing shows above the fold on load: the whole wrapper starts below it.

// Eased instead of linear: a linear gradient has a visible "start line" where it kicks in.
// ease-in-out (sine) sampled at 11 points
const fadeStops = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10
  const alpha = Math.round((0.5 - 0.5 * Math.cos(Math.PI * t)) * 100)
  return `color-mix(in oklch, var(--background) ${alpha}%, transparent) calc(var(--fade) * ${t})`
}).join(', ')

// A single blur with a gradient mask still shows where it starts; stacked layers that each kick in
// a bit further down (and blur what the layers above already blurred) build up gradually.
// Fewer, smaller blurs are cheaper; backdrop-filter is costly over a large area while scrolling
const blurs = [1, 3, 6, 12]

export function ContentOverHero({ children }: { children: React.ReactNode }) {
  return (
    <div
      // One wrapper rather than a background per section, or the hero would show through the gaps.
      // z-10 also makes this a stacking context, so the -z-10 layers sit between its background
      // and the sections
      className="relative z-10 flex flex-col gap-24 sm:gap-40 [--fade:28rem] sm:[--fade:40rem] pt-64 sm:pt-96"
      style={{
        background: `linear-gradient(to bottom, ${fadeStops}, var(--background) var(--fade))`,
      }}
    >
      {blurs.map((px, i) => {
        // Each layer fades in over its own slice of the fade and stays on below it
        const from = (i / blurs.length) * 100
        const to = ((i + 1) / blurs.length) * 100
        const mask = `linear-gradient(to bottom, transparent ${from}%, black ${to}%)`
        return (
          <div
            key={px}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-(--fade)"
            style={{
              backdropFilter: `blur(${px}px)`,
              WebkitBackdropFilter: `blur(${px}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        )
      })}
      {children}
    </div>
  )
}
