import { GlobalConfig } from 'payload'

export const Home: GlobalConfig = {
  slug: 'home',
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          label: 'Hero',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              name: 'bgMedia',
              label: 'Background media',
              type: 'upload',
              relationTo: ['media', 'video'],
              required: true,
            },
            { name: 'logo', type: 'upload', relationTo: 'logo' },
          ],
        },
        {
          name: 'aboutL63',
          label: 'About L63',
          fields: [
            { name: 'title', type: 'text' },
            { name: 'description', type: 'textarea' },
            { name: 'footer', type: 'textarea' },
            {
              name: 'image',
              label: 'image',
              type: 'upload',
              relationTo: ['media'],
            },
            { name: 'signature', type: 'upload', relationTo: 'logo' },
          ],
        },
        {
          name: 'projects',
          label: 'Projects',
          fields: [
            {
              name: 'featuredProjects',
              label: 'Featured projects',
              type: 'relationship',
              relationTo: 'projects',
              hasMany: true,
              admin: {
                isSortable: true,
                description:
                  'Shown in this order in the carousel. The middle project is centered when the page loads.',
              },
            },
          ],
        },
        {
          name: 'about',
          fields: [
            {
              name: 'heading',
              type: 'text',
              required: true,
            },
            {
              name: 'subtitle',
              type: 'text',
              required: true,
              defaultValue: 'placeholder',
            },
            {
              name: 'bio',
              type: 'textarea',
              required: true,
              defaultValue: 'Placeholder',
            },

            {
              name: 'aboutImages',
              label: 'About images',
              type: 'array',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          name: 'customers',
          fields: [
            {
              name: 'heading',
              type: 'text',
              required: true,
              defaultValue: 'Placeholder',
            },
            {
              name: 'customerLogos',
              label: 'Customer logos',
              type: 'array',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'logo',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          name: 'socials',
          fields: [
            {
              name: 'socialMedia',
              label: 'Social Media platforms',
              type: 'array',
              fields: [
                {
                  name: 'handle',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'image',
                  label: 'Account image',
                  type: 'upload',
                  relationTo: 'logo',
                },
                {
                  name: 'links',
                  type: 'array',
                  required: true,
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'Instagram', value: 'Instagram' },
                        { label: 'TikTok', value: 'TikTok' },
                      ],
                    },
                    {
                      name: 'url',
                      label: 'URL',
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
    },
  ],
}
