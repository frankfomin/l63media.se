import { PayloadImage } from '@/components/payload-image'
import { getContentBox, type ContentBox } from '@/lib/logo-box'
import type { Home, Media } from '@/payload-types'

type Logo = { id: string; media: Media; box: ContentBox }

// Widest a logo's --logo unit gets (lg); used to pick the image size to download
const MAX_LOGO_PX = 80

export async function CustomerSection({ customers }: { customers: Home['customers'] }) {
  const logos: Logo[] = await Promise.all(
    (customers.customerLogos ?? [])
      .filter((row) => typeof row.image === 'object' && row.image !== null)
      .map(async (row, i) => {
        const media = row.image as Media
        return { id: row.id ?? String(i), media, box: await getContentBox(media) }
      }),
  )

  // One reel copy has to be wider than a phone screen, or a gap shows before the loop restarts
  const reel = Array.from({ length: Math.ceil(6 / Math.max(logos.length, 1)) }, () => logos).flat()

  return (
    <section
      className="flex flex-col gap-10 px-2 sm:px-6 [--logo:3.5rem] sm:[--logo:4rem] lg:[--logo:5rem]"
      role="region"
      aria-roledescription="Customer logos"
      aria-label="Customers of L63 media"
    >
      <h2 className="text-center text-h1 uppercase">{customers.heading}</h2>

      {/* Phones: scrolls by on its own. Two identical copies side by side; moving the track by
          half its width lands exactly where it started, so the loop has no visible jump */}
      <div className="sm:hidden motion-reduce:hidden -mx-2 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div
          className="flex w-max animate-marquee"
          style={{ animationDuration: `${reel.length * 4}s` }}
        >
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              // The second copy is only there for the loop
              aria-hidden={copy === 1 || undefined}
              className="flex shrink-0 items-center gap-12 pr-12 opacity-60 grayscale"
            >
              {reel.map((logo, i) => (
                <li key={`${logo.id}-${i}`}>
                  <LogoImage logo={logo} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Larger screens, and phones set to reduce motion: a still row */}
      <ul className="hidden sm:flex motion-reduce:flex flex-wrap items-center justify-center gap-x-12 gap-y-10 lg:gap-x-20 opacity-60 grayscale">
        {logos.map((logo) => (
          <li key={logo.id}>
            <LogoImage logo={logo} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * Every logo covers the same area (--logo²) rather than the same height or width: same-height
 * makes wide wordmarks huge, same-width makes them tiny. Only the visible part of the file counts,
 * and the empty padding around it is cropped off.
 */
function LogoImage({ logo: { media, box } }: { logo: Logo }) {
  // Image pixels to multiples of --logo, so the visible part's area comes out at exactly --logo²
  const unit = 1 / Math.sqrt(box.width * box.height)
  const len = (px: number) => `calc(var(--logo) * ${(px * unit).toFixed(4)})`
  const fullWidth = media.width ?? box.width
  const fullHeight = media.height ?? box.height

  return (
    <div
      className="relative overflow-hidden"
      style={{ width: len(box.width), height: len(box.height) }}
    >
      <PayloadImage
        media={media}
        loading="eager"
        sizes={`${Math.ceil(MAX_LOGO_PX * fullWidth * unit)}px`}
        // max-w-none: the whole file is drawn and the box crops it; the default max-width:100%
        // would squeeze it into the box instead
        className="absolute max-w-none rounded-none"
        style={{
          width: len(fullWidth),
          height: len(fullHeight),
          left: len(-box.left),
          top: len(-box.top),
        }}
      />
    </div>
  )
}
