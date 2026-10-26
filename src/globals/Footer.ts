import { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'nav',
          label: 'Nav',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'logo',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
