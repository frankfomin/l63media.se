import { GlobalConfig } from 'payload'

export const Nav: GlobalConfig = {
  slug: 'nav',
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
            {
              name: 'links',
              type: 'array',
              required: true,
              fields: [
                {
                  name: 'link',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Hem', value: '/' },
                    { label: 'Om mig', value: '/om-mig' },
                    { label: 'Alla projekt', value: '/alla-projekt' },
                    { label: 'Galleriet', value: '/galleriet' },
                  ],
                },

                {
                  name: 'label',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
