import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { APIError, type CollectionBeforeOperationHook } from 'payload'

// Longest side of the output video; anything larger is scaled down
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
      '-crf', '23',
      '-preset', 'medium',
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
  } finally {
    await rm(dir, { force: true, recursive: true })
  }

  return args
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
