import { getPayload } from 'payload'
import config from '@payload-config'
import { Button } from '@/components/button'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const payload = await getPayload({ config })
  const { docs: categories } = await payload.find({
    collection: 'project-category',
    pagination: false,
    depth: 2,
    joins: { projects: { sort: '-createdAt' } },
  })
  console.log({ categories })
  return (
    <main className="max-w-[120rem] pt-40 w-full mx-auto px-4 flex flex-col gap-20">
      <header>
        <div className="flex gap-5 w-1/2">
          {categories.map((c) => (
            <Button className="bg-amber-400" key={c.id}>
              {c.label}
            </Button>
          ))}
        </div>
      </header>
    </main>
  )
}
