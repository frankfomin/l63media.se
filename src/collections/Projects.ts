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
      name: 'services',
      type: 'text',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'posterImage',
      label: 'Poster image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'bgContent',
      label: 'Background content',
      required: true,
      type: 'upload',
      relationTo: ['media', 'video'],
    },
    {
      name: 'customer',
      type: 'text',
      defaultValue: 'Kund',
    },
    {
      name: 'year',
      type: 'text',
      defaultValue: '2026',
    },
    {
      name: 'category',
      type: 'relationship',
      hasMany: true,
      required: true,
      relationTo: 'project-category',
    },
    {
      name: 'media',
      label: 'Main media',
      type: 'array',
      admin: {
        description: 'Add a video or an image per row',
      },
      fields: [
        {
          name: 'media',
          label: 'Media',
          type: 'upload',
          relationTo: ['video', 'media'],
        },
      ],
    },
    slugField(),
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
