import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { APIError, type CollectionBeforeOperationHook, type PayloadRequest } from 'payload'
import sharp from 'sharp'

import type { Video } from '../payload-types'
import { createPoster, idOf } from './videoPoster'

// Longest side of the output video; anything larger is scaled down.
// Videos are shown in carousels at a fraction of the screen width, so 1920 is plenty
const MAX_SIZE = 1920

/**
 * Re-encodes every uploaded video to a web-friendly H.264 MP4 before Payload stores it.
 * Runs in beforeOperation because that is the last point where req.file can be swapped
 * before Payload generates the file data and hands it to the storage adapter.
 */
export const transcodeVideo: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  if (operation !== 'create' && operation !== 'update') return args

  const file = req.file
  if (!file?.mimetype.startsWith('video/')) return args

  // Access control runs after this hook, so don't let anonymous requests start an encode
  if (!req.user) return args

  const dir = await mkdtemp(path.join(tmpdir(), 'transcode-'))
  const output = path.join(dir, 'output.mp4')

  try {
    let input = file.tempFilePath
    if (!input) {
      input = path.join(dir, 'input')
      await writeFile(input, file.data)
    }

    await runFfmpeg([
      '-i', input,
      '-map', '0:v:0',
      '-map', '0:a:0?',
      '-c:v', 'libx264',
      // CRF 20 looks the same as 18 in a browser at a much smaller file size;
      // `slow` buys extra quality at the same CRF for a longer encode
      '-crf', '20',
      '-preset', 'slow',
      '-pix_fmt', 'yuv420p',
      '-vf', `scale='min(${MAX_SIZE},iw)':'min(${MAX_SIZE},ih)':force_original_aspect_ratio=decrease:force_divisible_by=2`,
      '-c:a', 'aac',
      '-b:a', '128k',
      '-map_metadata', '-1',
      '-movflags', '+faststart',
      '-y', output,
    ])

    const data = await readFile(output)
    req.file = {
      data,
      mimetype: 'video/mp4',
      name: file.name.replace(/\.[^.]+$/, '') + '.mp4',
      size: data.length,
    }

    // The hook's args are typed for any collection; this one only runs on `video`
    const videoArgs = args as VideoArgs

    // Payload only measures images, so a video's dimensions come from its poster frame
    const poster = await extractPoster(output, dir)
    videoArgs.data = { ...videoArgs.data, width: poster.width, height: poster.height }

    const alt = videoArgs.data.alt ?? (await findExisting(videoArgs.id, req))?.alt
    // Without alt the save fails validation anyway, so don't leave a poster behind
    if (alt && (await needsNewPoster(videoArgs, operation, req))) {
      const doc = await createPoster({ data: poster.data, videoName: file.name, alt, req })
      videoArgs.data.poster = doc.id
    }
  } finally {
    await rm(dir, { force: true, recursive: true })
  }

  return args
}

/**
 * Picks the most representative frame of the first few seconds (closest to their average colour),
 * since the very first frame is often black or mid-fade.
 */
export async function extractPoster(video: string, dir: string) {
  const output = path.join(dir, 'poster.jpg')
  await runFfmpeg([
    '-t', '3',
    '-i', video,
    '-vf', 'thumbnail=300',
    '-frames:v', '1',
    '-q:v', '2',
    '-y', output,
  ])
  const data = await readFile(output)
  const { width, height } = await sharp(data).metadata()
  return { data, width, height }
}

function findExisting(id: number | string | undefined, req: PayloadRequest) {
  if (id === undefined) return undefined
  return req.payload.findByID({ collection: 'video', id, depth: 0, req, disableErrors: true })
}

type VideoArgs = { id?: number | string; data?: Partial<Video> }

// Only an automatic poster gets replaced when the file changes; one picked in the admin stays
async function needsNewPoster(args: VideoArgs, operation: string, req: PayloadRequest) {
  if (operation === 'create') return !args.data?.poster

  const existing = await findExisting(args.id, req)
  if (!existing) return false
  const current = idOf(existing.poster)
  const requested = idOf(args.data?.poster)
  // A different poster chosen in this same save wins over a generated one
  if (requested && requested !== current) return false
  if (!current) return true

  const media = await req.payload.findByID({
    collection: 'media',
    id: current,
    req,
    disableErrors: true,
  })
  return !media || Boolean(media.autoPoster)
}

function runFfmpeg(args: string[]) {
  return new Promise<void>((resolve, reject) => {
    const ffmpeg = spawn(process.env.FFMPEG_PATH || 'ffmpeg', ['-hide_banner', '-loglevel', 'error', ...args])

    let stderr = ''
    ffmpeg.stderr.on('data', (chunk) => (stderr += chunk))

    ffmpeg.on('error', (err) => reject(new APIError(`Could not start ffmpeg: ${err.message}`, 500)))
    ffmpeg.on('close', (code) => {
      if (code === 0) return resolve()
      reject(new APIError(`Video conversion failed: ${stderr.trim() || `ffmpeg exited with ${code}`}`, 400))
    })
  })
}
