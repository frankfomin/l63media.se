import type { CollectionConfig } from 'payload'

import { transcodeVideo } from '../hooks/transcodeVideo'

export const Video: CollectionConfig = {
  slug: 'video',
  access: {
    read: () => true,
  },
  hooks: {
    beforeOperation: [transcodeVideo],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },

    {
      name: 'vertical',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
  upload: {
    mimeTypes: ['video/*'],
  },
}
