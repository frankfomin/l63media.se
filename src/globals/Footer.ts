import { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'footer',
          fields: [
            {
              name: 'word1',
              type: 'text',
              required: true,
            },
            {
              name: 'word2',
              type: 'text',
              required: true,
            },
            {
              name: 'word3',
              type: 'text',
              required: true,
            },
            {
              name: 'latitude',
              type: 'text',
              defaultValue: `63°49'44.002"N`,
              required: true,
            },
            {
              name: 'city',
              type: 'text',
              defaultValue: 'Umeå',
              required: true,
            },
            {
              name: 'longitude',
              type: 'text',
              defaultValue: `20°15'25.268"E`,
              required: true,
            },
            {
              name: 'bgImage',
              label: 'Background image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              name: 'email',
              type: 'email',
              defaultValue: 'kontakt@l63media.se',
            },
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  name: 'platform',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'handle',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'url',
                  type: 'text',
                  required: true,
                },
              ],
              defaultValue: [
                {
                  platform: 'Instagram',
                  handle: '@l63.media',
                  url: 'https://www.instagram.com/l63.media/',
                },
                {
                  platform: 'TikTok',
                  handle: '@lindskolds',
                  url: 'https://www.tiktok.com/@lindskolds',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
