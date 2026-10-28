'use client'

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { Button } from './button'

const labels = {
  idle: 'Hör av dig',
  hover: 'Kopiera',
  copied: 'Kopierat',
}

type Status = keyof typeof labels

const statuses = Object.keys(labels) as Status[]

const roll = { duration: 0.4, ease: 'circ.inOut', overwrite: true }

export function CopyButton({
  value,
  className,
  children = value,
}: {
  value: string
  className?: string
  children?: React.ReactNode
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<Partial<Record<Status, HTMLSpanElement | null>>>({})
  const statusRef = useRef<Status>('idle')
  const [status, setStatus] = useState<Status>('idle')

  const { contextSafe } = useGSAP(
    () => {
      gsap.set(
        statuses.filter((s) => s !== 'idle').map((s) => labelRefs.current[s]),
        { y: 0, yPercent: 100 },
      )
    },
    { scope: containerRef },
  )

  const show = contextSafe((next: Status) => {
    const prev = statusRef.current
    if (next === prev) return
    statusRef.current = next
    setStatus(next)

    const dir = statuses.indexOf(next) > statuses.indexOf(prev) ? 1 : -1
    const incoming = labelRefs.current[next]!
    gsap.to(labelRefs.current[prev]!, { yPercent: -100 * dir, ...roll })
    if (gsap.isTweening(incoming)) gsap.to(incoming, { yPercent: 0, ...roll })
    else gsap.fromTo(incoming, { yPercent: 100 * dir }, { yPercent: 0, ...roll })
  })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      show('copied')
    } catch {}
  }

  return (
    <div ref={containerRef} className={cn('inline-flex flex-col items-center gap-3', className)}>
      {/* All labels share one grid cell, so the box fits the longest and nothing shifts */}
      <span aria-hidden className="grid justify-items-center overflow-hidden text-xs">
        {statuses.map((s) => (
          <span
            key={s}
            ref={(el) => {
              labelRefs.current[s] = el
            }}
            className="col-start-1 row-start-1"
            style={s === 'idle' ? undefined : { transform: 'translateY(100%)' }}
          >
            {labels[s]}
          </span>
        ))}
      </span>
      <span className="sr-only" aria-live="polite">
        {status === 'copied' ? labels.copied : ''}
      </span>
      <Button
        type="button"
        onMouseEnter={() => show('hover')}
        onMouseLeave={() => show('idle')}
        onFocus={() => show('hover')}
        onBlur={() => show('idle')}
        onClick={copy}
      >
        {children}
      </Button>
    </div>
  )
}
