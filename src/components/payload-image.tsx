import Image, { type ImageProps } from 'next/image'

import type { Media } from '@/payload-types'

type Props = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> & {
  media: number | Media | null | undefined
  alt?: string
}

export function PayloadImage({ media, alt, fill, style, ...props }: Props) {
  // An ID means the relation wasn't populated (depth 0); nothing to render
  if (!media || typeof media !== 'object' || !media.url) return null

  return (
    <Image
      src={media.url}
      alt={alt ?? media.alt}
      fill={fill}
      // next/image needs either `fill` or explicit dimensions
      {...(!fill && { width: media.width ?? 1200, height: media.height ?? 800 })}
      // Keep the focal point set in the admin in frame when object-cover crops the image
      style={{ objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%`, ...style }}
      {...props}
    />
  )
}
