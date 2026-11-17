import { getCategories, getProjects } from '@/lib/cms'
import { FilterProjects } from './filter-projects'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const [categories, projects] = await Promise.all([getCategories(), getProjects()])

  return (
    <main className="max-w-[120rem] pt-40 w-full mx-auto px-2 sm:px-6 flex flex-col gap-20">
      <FilterProjects categories={categories} projects={projects} />
    </main>
  )
}
