import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  Payload,
  PayloadRequest,
} from 'payload'

import type { Media } from '../payload-types'

export const idOf = (value: number | Media | null | undefined) =>
  typeof value === 'object' ? value?.id : value

/**
 * Stores a video's poster in `media`, flagged as automatic so it can be cleaned up with its video.
 * Pass `req` from inside a hook to share its transaction, or `payload` from a script.
 */
export async function createPoster({
  data,
  videoName,
  alt,
  req,
  payload = req?.payload,
}: {
  data: Buffer
  videoName: string
  alt: string
  req?: PayloadRequest
  payload?: Payload
}) {
  if (!payload) throw new Error('createPoster needs req or payload')

  // A nested local API call replaces req.file with its own file, but the video's operation
  // still needs the video once this returns
  const videoFile = req?.file
  try {
    return await payload.create({
      collection: 'media',
      data: { alt, autoPoster: true },
      file: {
        data,
        mimetype: 'image/jpeg',
        name: `${videoName.replace(/\.[^.]+$/, '')}-poster.jpg`,
        size: data.length,
      },
      req,
    })
  } finally {
    if (req) req.file = videoFile
  }
}

async function deleteIfAutomatic(id: number, req: PayloadRequest) {
  const media = await req.payload.findByID({ collection: 'media', id, req, disableErrors: true })
  if (media?.autoPoster) await req.payload.delete({ collection: 'media', id, req })
}

// An automatic poster belongs to its video, so it goes as soon as the video stops using it:
// a new file generated a fresh one, or a poster was picked in the admin instead
export const deleteReplacedPoster: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  operation,
  req,
}) => {
  if (operation !== 'update') return doc
  const previous = idOf(previousDoc?.poster)
  if (previous && previous !== idOf(doc.poster)) await deleteIfAutomatic(previous, req)
  return doc
}

export const deleteAutomaticPoster: CollectionAfterDeleteHook = async ({ doc, req }) => {
  const poster = idOf(doc.poster)
  if (poster) await deleteIfAutomatic(poster, req)
}
