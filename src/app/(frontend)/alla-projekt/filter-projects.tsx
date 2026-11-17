'use client'

import { Button } from '@/components/button'
import { PayloadImage } from '@/components/payload-image'
import { Project, ProjectCategory } from '@/payload-types'
import { gsap, useGSAP } from '@/lib/gsap'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { TextAnimation } from '@/components/text-animation'

// `category` is hasMany and may be IDs or populated docs depending on query depth
function categoryIds(project: Project) {
  return (project.category ?? []).map((c) => (typeof c === 'number' ? c : c.id))
}

export function FilterProjects({
  categories,
  projects,
}: {
  categories: ProjectCategory[]
  projects: Project[]
}) {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)

  const gridRef = useRef<HTMLElement>(null)
  const isFirstRender = useRef(true)

  const activeProjects =
    activeCategory === null
      ? projects
      : projects.filter((p) => categoryIds(p).includes(activeCategory))

  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false
        return
      }
      gsap.fromTo(
        '.project-card',
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out', stagger: 0.05 },
      )
    },
    { dependencies: [activeCategory], scope: gridRef },
  )

  const { contextSafe } = useGSAP({ scope: gridRef })

  // Fade the current cards out, and only swap the filter once they're gone
  const changeFilter = contextSafe((category: number | null) => {
    if (category === activeCategory) return
    gsap.to('.project-card', {
      autoAlpha: 0,
      y: -10,
      duration: 0.25,
      ease: 'power2.in',
      overwrite: true,
      onComplete: () => setActiveCategory(category),
    })
  })

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-6">
        <h1 className="text-zh1 sm:text-display uppercase overflow-hidden">
          <TextAnimation>Alla projekt</TextAnimation>
        </h1>
        <div className="flex flex-wrap gap-3 sm:gap-5">
          <Button
            onClick={() => changeFilter(null)}
            aria-pressed={activeCategory === null}
            className="uppercase"
          >
            All
            <span className="text-muted text-sm">{projects.length}</span>
          </Button>
          {categories.map((c) => {
            const count = projects.filter((p) => categoryIds(p).includes(c.id)).length
            if (count < 1) return null

            const active = activeCategory === c.id
            return (
              <Button
                key={c.id}
                onClick={() => changeFilter(c.id)}
                aria-pressed={active}
                className="uppercase"
              >
                {c.label}
                <span className="text-muted text-sm">{count}</span>
              </Button>
            )
          })}
        </div>
      </header>
      <section
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start gap-x-4 gap-y-10"
      >
        {activeProjects.map((p, i) => {
          const tags = categoryIds(p)
            .map((id) => categories.find((c) => c.id === id)?.label)
            .filter(Boolean)

          return (
            <Link
              key={p.id}
              href={`/projekt/${p.slug}`}
              className="project-card flex flex-col gap-3"
            >
              <PayloadImage
                media={p.posterImage}
                // The first row (up to three columns) is on screen on load
                loading={i < 3 ? 'eager' : 'lazy'}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="w-full h-auto object-contain"
              />
              <div className="flex flex-col gap-2">
                <h2 className="text-h4 uppercase">{p.title}</h2>
                {tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-3xl border px-3 py-1 text-sm uppercase opacity-60"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Link>
          )
        })}
      </section>
    </div>
  )
}
