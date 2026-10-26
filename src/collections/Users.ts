import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  // Adds email + password fields and login/logout to this collection
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  // No `access` here: by default only logged-in users can read or change anything
  fields: [],
}
