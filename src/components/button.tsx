'use client'

import * as React from 'react'
import { useRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

// No CSS transitions here: GSAP animates the padding on hover and a transition would fight it
const buttonVariants = cva(
  "group/button relative hover:cursor-pointer isolate text-lead inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap select-none active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'rounded-3xl border',
      },
      size: {
        default:
          'h-13 gap-1.5 px-6 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon: 'size-8',
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        'icon-sm':
          'size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg',
        'icon-lg': 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

const canHover = () => matchMedia('(hover: hover)').matches

function Button({
  className,
  variant = 'default',
  size = 'default',
  children,
  onMouseEnter,
  onMouseLeave,
  ...props
}: Omit<React.ComponentProps<'button'>, 'ref'> & VariantProps<typeof buttonVariants>) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const grow = useRef<gsap.core.Tween>(null)

  const { contextSafe } = useGSAP(() => {})

  // The fill starts one button-width to the left (-left-full): 100 is over the button, 200 is past it.
  // Skipped on touch screens: a tap fires mouseenter, but mouseleave only comes with the next tap
  // somewhere else, so the fill would get stuck over the button
  const startAnimation = contextSafe((e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseEnter?.(e)
    if (!canHover()) return
    gsap.to(fillRef.current, {
      xPercent: 100,
      duration: 0.4,
      ease: 'power3.inOut',
      overwrite: true,
    })
    grow.current?.play()
  })

  const endAnimation = contextSafe((e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e)
    if (!canHover()) return
    gsap.to(fillRef.current, {
      xPercent: 200,
      duration: 0.4,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => gsap.set(fillRef.current, { xPercent: 0 }),
    })
    grow.current?.reverse()
  })

  return (
    <button
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
      ref={buttonRef}
      onMouseEnter={startAnimation}
      onMouseLeave={endAnimation}
    >
      <span
        ref={fillRef}
        aria-hidden
        className="absolute inset-y-0 -left-full -z-10 w-full rounded-3xl bg-foreground"
      />
      <span className="inline-flex items-center gap-1.5 mix-blend-difference">{children}</span>
    </button>
  )
}

export { Button, buttonVariants }
