import { getCategories, getProjects } from '@/lib/cms'
import { FilterProjects } from './filter-projects'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const [categories, projects] = await Promise.all([getCategories(), getProjects()])

  return (
    <main className="content-column pt-40 flex flex-col gap-20">
      <FilterProjects categories={categories} projects={projects} />
    </main>
  )
}
