import { CollectionConfig, slugField } from 'payload'

export const ProjectCategory: CollectionConfig = {
  slug: 'project-category',
  admin: { useAsTitle: 'label' },
  access: { read: () => true },
  fields: [
    { name: 'category', type: 'text' },
    { name: 'label', type: 'text' },
    // required: false so the schema push can add the column to existing rows. A required
    // column would make it TRUNCATE ... CASCADE this table, which also wipes projects (they
    // reference categories) and everything referencing projects
    slugField({ useAsSlug: 'category', required: false }),
    // Not stored: looked up at query time from the projects whose `category` points here
    {
      name: 'projects',
      type: 'join',
      collection: 'projects',
      on: 'category',
      // 0 = all; the default is only 10 per category
      defaultLimit: 0,
    },
  ],
}
