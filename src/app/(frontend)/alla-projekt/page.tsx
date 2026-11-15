import { getPayload } from 'payload'
import config from '@payload-config'
import { FilterProjects } from './filter-projects'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const payload = await getPayload({ config })
  const { docs: categories } = await payload.find({
    collection: 'project-category',
    pagination: false,
    depth: 0,
    // Filtering is done client-side from `projects`, so the join isn't needed
    joins: false,
  })
  const { docs: projects } = await payload.find({
    collection: 'projects',
    sort: 'createdAt',
    pagination: false,
    depth: 1,
  })

  return (
    <main className="max-w-[120rem] pt-40 w-full mx-auto px-2 sm:px-6 flex flex-col gap-20">
      <FilterProjects categories={categories} projects={projects} />
    </main>
  )
}
