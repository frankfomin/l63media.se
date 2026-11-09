import type { Video } from '@/payload-types'

// Dimensions are measured on upload; 16:9 covers a video saved before that existed
export const videoRatio = (video: Video) =>
  video.width && video.height ? video.width / video.height : 16 / 9

// Square counts too: at full width it would already be taller than the screen
export const isVertical = (video: Video) => videoRatio(video) <= 1

// Only one video on the page plays with sound; starting one pauses whichever had it before
let withSound: HTMLVideoElement | null = null
export function claimSound(video: HTMLVideoElement) {
  if (withSound && withSound !== video) withSound.pause()
  withSound = video
}
