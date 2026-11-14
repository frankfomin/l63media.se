import type { CollectionConfig } from 'payload'

import { transcodeVideo } from '../hooks/transcodeVideo'
import { deleteAutomaticPoster, deleteReplacedPoster } from '../hooks/videoPoster'

export const Video: CollectionConfig = {
  slug: 'video',
  access: {
    read: () => true,
  },
  hooks: {
    beforeOperation: [transcodeVideo],
    afterChange: [deleteReplacedPoster],
    afterDelete: [deleteAutomaticPoster],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'preRoll',
      label: 'Pre roll video',
      admin: {
        description: 'Video prerolls before video is played',
      },
      type: 'upload',
      relationTo: 'video',
    },
    {
      name: 'poster',
      type: 'upload',
      relationTo: 'media',
      admin: {
        position: 'sidebar',
        description: "Generated from the video on upload. Replace it if the frame doesn't fit.",
      },
    },
  ],
  upload: {
    mimeTypes: ['video/*'],
  },
}
