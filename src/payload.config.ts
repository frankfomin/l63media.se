import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import os from 'os'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { s3Storage } from '@payloadcms/storage-s3'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { Users } from './collections/Users'
import { About } from './globals/About'
import { Home } from './globals/Home'
import { Nav } from './globals/Nav'
import { Video } from './collections/Video'
import { Logo } from './collections/Logo'
import { Footer } from './globals/Footer'
import { ProjectCategory } from './collections/ProjectCategory'
import { Gallery } from './globals/Gallery'
import { withGlobalRevalidation, withRevalidation } from './hooks/revalidateCms'
const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
//test
// R2 files are public, so link straight to the bucket instead of streaming them through Payload
const r2PublicFiles = {
  disablePayloadAccessControl: true,
  generateFileURL: ({ filename, prefix }: { filename: string; prefix?: string }) => {
    const key = [prefix, filename]
      .filter(Boolean)
      .map((part) => encodeURIComponent(part!))
      .join('/')
    return `${process.env.R2_PUBLIC_URL}/${key}`
  },
} as const

export default buildConfig({
  admin: {
    // The collection whose documents can log in to /admin
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  // Saving or deleting content clears the frontend's cache (src/lib/cms.ts). Not Users: the site
  // shows nothing from them, and logging in saves the user, which would clear it every time
  globals: [Home, About, Nav, Footer, Gallery].map(withGlobalRevalidation),
  collections: [...[Projects, ProjectCategory, Media, Video, Logo].map(withRevalidation), Users],
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  upload: {
    limits: {
      fileSize: 500 * 1024 * 1024,
    },
    requestSizeLimit: 510 * 1024 * 1024,

    useTempFiles: true,
    tempFileDir: os.tmpdir(),
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  plugins: [
    s3Storage({
      enabled: Boolean(process.env.R2_BUCKET),
      collections: {
        media: r2PublicFiles,
        logo: r2PublicFiles,
        video: r2PublicFiles,
      },
      bucket: process.env.R2_BUCKET!,
      config: {
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID!,
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
        },
        region: 'auto',
        endpoint: process.env.R2_ENDPOINT,
        forcePathStyle: true,
      },
    }),
  ],
})
