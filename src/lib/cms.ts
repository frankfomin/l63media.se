import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { CMS_TAG } from './cms-tag'

/**
 * Cached reads of the Payload content for the frontend.
 *
 * Every query goes to the database in Frankfurt, and Payload makes a separate round trip for each
 * related document it fills in (a project's images, videos, their posters…), so an uncached page
 * spent up to a second waiting on the database. Cached, a page is served without touching it.
 *
 * Everything shares one tag, cleared on any save or delete in the admin (see
 * src/hooks/revalidateCms.ts). One tag rather than one per collection: related documents are
 * copied into the results (a project includes its media), so changing an image would otherwise
 * have to know every cached query that might contain it.
 *
 * unstable_cache rather than Next 16's 'use cache': that needs the cacheComponents flag, which
 * changes how the whole app renders (route segment config like `dynamic` is no longer allowed) and
 * would also apply to the Payload admin. unstable_cache is still supported and needs no flag.
 */
const cached = <Args extends unknown[], R>(key: string, fn: (...args: Args) => Promise<R>) =>
  // The arguments are part of the cache key automatically, e.g. the slug in getProject
  unstable_cache(fn, [key], { tags: [CMS_TAG] })

const payload = () => getPayload({ config })

export const getNav = cached('nav', async () => (await payload()).findGlobal({ slug: 'nav' }))

export const getFooter = cached('footer', async () =>
  (await payload()).findGlobal({ slug: 'footer' }),
)

export const getHome = cached('home', async () =>
  (await payload()).findGlobal({ slug: 'home', depth: 2 }),
)

export const getAbout = cached('about', async () => (await payload()).findGlobal({ slug: 'about' }))

export const getGallery = cached('gallery', async () =>
  (await payload()).findGlobal({ slug: 'gallery', depth: 1 }),
)

export const getCategories = cached('categories', async () => {
  const { docs } = await (
    await payload()
  ).find({
    collection: 'project-category',
    pagination: false,
    depth: 0,
    // Filtering is done client-side from the projects, so the join isn't needed
    joins: false,
  })
  return docs
})

/** Every project with its poster and categories, oldest first: the "Alla projekt" grid */
export const getProjects = cached('projects', async () => {
  const { docs } = await (
    await payload()
  ).find({
    collection: 'projects',
    sort: 'createdAt',
    pagination: false,
    depth: 1,
  })
  return docs
})

/**
 * Just what a project link needs, oldest first. Much cheaper than getProjects: only the poster is
 * filled in, not every project's media
 */
export const getProjectLinks = cached('project-links', async () => {
  const { docs } = await (
    await payload()
  ).find({
    collection: 'projects',
    sort: 'createdAt',
    pagination: false,
    depth: 1,
    select: { slug: true, title: true, posterImage: true },
  })
  return docs
})

/** One project with everything on its page filled in (media, videos and their posters) */
export const getProject = cached('project', async (slug: string) => {
  const { docs } = await (
    await payload()
  ).find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
    pagination: false,
    depth: 2,
  })
  return docs[0] ?? null
})
