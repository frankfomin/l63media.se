// Server only: uses sharp, and downloads the files
import sharp from 'sharp'
import type { Media } from '@/payload-types'

/** The part of an image that isn't transparent or background padding, in image pixels */
export type ContentBox = { left: number; top: number; width: number; height: number }

// Per server process; each logo is only downloaded and measured once
const boxes = new Map<string, Promise<ContentBox>>()

/**
 * Logo files often come with a lot of empty space around the mark (the Volvo one is a thin
 * wordmark in the middle of a 16:9 canvas), which makes them look much smaller than they're sized.
 * This finds the visible part so it can be sized and cropped to that instead.
 */
export function getContentBox(media: Media): Promise<ContentBox> {
  const full = { left: 0, top: 0, width: media.width ?? 1, height: media.height ?? 1 }
  if (!media.url) return Promise.resolve(full)

  let box = boxes.get(media.url)
  if (!box) {
    box = measure(media.url, full).catch(() => {
      // Not cached: a failed download is tried again on the next render
      boxes.delete(media.url!)
      return full
    })
    boxes.set(media.url, box)
  }
  return box
}

async function measure(url: string, full: ContentBox): Promise<ContentBox> {
  const res = await fetch(url, { cache: 'force-cache' })
  if (!res.ok) return full
  // trim() removes the border matching the top-left pixel: transparency, or a flat background
  const { info } = await sharp(Buffer.from(await res.arrayBuffer()))
    .trim({ threshold: 10 })
    .toBuffer({ resolveWithObject: true })

  return {
    left: -(info.trimOffsetLeft ?? 0),
    top: -(info.trimOffsetTop ?? 0),
    width: info.width,
    height: info.height,
  }
}
