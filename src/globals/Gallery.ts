import type { GlobalConfig } from 'payload'

export const Gallery: GlobalConfig = {
  slug: 'gallery',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'images',
      type: 'array',
      fields: [
        {
          name: 'image',
          required: true,
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
