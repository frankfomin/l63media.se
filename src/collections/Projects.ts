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
      name: 'mediaByYear',
      label: 'Main media by year',
      type: 'array',
      admin: {
        description:
          'One row per year, for long partnerships. The year is only shown as a title on the site when there is more than one year',
      },
      fields: [
        {
          name: 'year',
          type: 'text',
          required: true,
        },
        {
          name: 'media',
          label: 'Media',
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
      ],
    },
    slugField(),
    {
      name: 'bts',
      label: 'Behind the scenes',
      type: 'upload',
      relationTo: ['media', 'video'],
      hasMany: true,
      admin: {
        description: 'Images and videos, shown in a grid. Only visible if it has content',
        isSortable: true,
      },
    },
  ],
}
