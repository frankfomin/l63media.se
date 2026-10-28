import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  access: {
    // Projects are public on the website; creating/editing still requires login
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'updatedAt'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'video',
      required: true,
    },
    {
      name: 'btsVideo',
      label: 'BTS video',
      type: 'upload',
      relationTo: 'video',
    },

    // Generates a URL-friendly slug from `title`, e.g. "Volvo Summer Ad" -> "volvo-summer-ad"
    slugField(),
    {
      name: 'coverImage',
      label: 'Cover image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'otherImages',
      label: 'Other images',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'otherVideos',
      label: 'Other videos',
      type: 'array',
      fields: [
        {
          name: 'video',
          type: 'upload',
          relationTo: 'video',
          required: true,
        },
      ],
    },
  ],
}
