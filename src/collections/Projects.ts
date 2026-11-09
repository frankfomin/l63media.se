import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  access: {
    read: () => true,
  },
  admin: { useAsTitle: 'title' },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      hasMany: true,
      required: true,
      relationTo: 'project-category',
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
    slugField(),
    {
      name: 'coverImage',
      label: 'Cover image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'gallery',
      label: 'Gallery',
      type: 'upload',
      relationTo: ['media', 'video'],
      hasMany: true,
      admin: {
        description: 'Images and videos shown below the main video, in this order',
      },
    },
  ],
}
