import type { GlobalConfig } from 'payload'

export const About: GlobalConfig = {
  slug: 'about',
  access: {
    // Anyone can read it on the website; editing still requires login
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'bio1',
      type: 'textarea',
      required: true,
    },
    {
      name: 'bio2',
      type: 'textarea',
      required: true,
    },
    {
      name: 'heroPortrait',
      label: 'Hero Portrait',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'portrait',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
