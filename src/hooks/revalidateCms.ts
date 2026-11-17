import { revalidateTag } from 'next/cache'
import type { CollectionConfig, GlobalConfig } from 'payload'

import { CMS_TAG } from '../lib/cms-tag'

/**
 * Clears the frontend's cached content (src/lib/cms.ts) after anything is saved or deleted, so
 * the change shows on the site straight away.
 */
function revalidateCms() {
  try {
    // expire: 0 so the next visit waits for fresh data instead of being served the old version
    // once more, which would look like the save didn't work
    revalidateTag(CMS_TAG, { expire: 0 })
  } catch {
    // Outside a Next.js request (a script using the local API) there's no cache to clear
  }
}

const afterChange = <T>({ doc }: { doc: T }) => {
  revalidateCms()
  return doc
}

const afterDelete = () => revalidateCms()

/** Adds the cache-clearing hooks to a collection, after any hooks it already has */
export const withRevalidation = (collection: CollectionConfig): CollectionConfig => ({
  ...collection,
  hooks: {
    ...collection.hooks,
    afterChange: [...(collection.hooks?.afterChange ?? []), afterChange],
    afterDelete: [...(collection.hooks?.afterDelete ?? []), afterDelete],
  },
})

/** Adds the cache-clearing hook to a global, after any hooks it already has */
export const withGlobalRevalidation = (global: GlobalConfig): GlobalConfig => ({
  ...global,
  hooks: {
    ...global.hooks,
    afterChange: [...(global.hooks?.afterChange ?? []), afterChange],
  },
})
