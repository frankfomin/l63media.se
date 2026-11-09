import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',

  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      // Set on posters generated from a video, so they are deleted along with it
      name: 'autoPoster',
      type: 'checkbox',
      admin: { hidden: true },
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
    formatOptions: {
      format: 'webp',
      options: { quality: 95 },
    },
    resizeOptions: {
      width: 2560,
      withoutEnlargement: true,
    },
  },
}
