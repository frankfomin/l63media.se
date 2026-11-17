import { cn } from '@/lib/utils'
import { Footer as TFooter } from '@/payload-types'
import { LocalTime } from './local-time'
import { PayloadImage } from './payload-image'
import { Button } from './button'
import { CopyButton } from './copy-button'
import { ScrollToTopLink } from './scroll-to-top-link'

export const dynamic = 'force-dynamic'

export function Footer({ footer }: { footer: TFooter['footer'] }) {
  return (
    <footer className="max-w-[120rem] mx-auto pt-40 sm:pt-100">
      {/* svh: on phones `screen` is the height with the browser bars hidden, so part of it would
          sit behind them */}
      <div className="relative h-svh">
        {/* Cropped around the focal point set in the admin */}
        <PayloadImage
          quality={95}
          className="absolute object-cover rounded-md top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-full w-full -z-50"
          media={footer.bgImage}
        />

        <section className="uppercase h-full flex-1 pb-30">
          <div className="flex flex-col gap-5 pt-50 sm:pt-30 items-center h-full">
            {/* On phones the coordinates move down to the "Lokal tid" column */}
            <div className="hidden sm:flex flex-row gap-2 text-lead">
              <p>{footer.latitude}</p>
              <p>{footer.city}</p>
              <p>{footer.longitude}</p>
            </div>
            <div className="flex flex-row items-center gap-5 sm:gap-10">
              <p className="text-h1 sm:text-display font-display">{footer.word1}</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="hidden sm:block sm:w-35"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                />
              </svg>

              <p className="text-h1 sm:text-display font-display">{footer.word2}</p>
            </div>
            <p className="text-h1 sm:text-display font-display">{footer.word3}</p>
            <CopyButton value="kontakt@l63media.se" />
          </div>
        </section>
      </div>
      <div className="relative ml-[calc(50%-50vw)] w-screen overflow-hidden">
        <div className="relative z-10 mx-auto grid max-w-[120rem] gap-12 px-2 sm:px-6 pt-20 sm:grid-cols-2 lg:grid-cols-4">
          <FooterColumn label="Kontakt">
            {footer.email && (
              <a href={`mailto:${footer.email}`} className={cn('text-lead', linkClass)}>
                {footer.email}
              </a>
            )}
          </FooterColumn>
          <FooterColumn label="Följ">
            <ul className="flex flex-col gap-3">
              {footer.socials?.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {social.platform} <span className="text-muted">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>
          <FooterColumn label="Lokal tid">
            <div className="flex flex-col gap-2">
              <div className="text-lead">
                <LocalTime place={footer.city} />
              </div>
              {/* Shown here on phones only; from sm up they sit above the big heading */}
              <p className="text-label text-muted uppercase tabular-nums sm:hidden">
                {footer.latitude} {footer.longitude}
              </p>
            </div>
          </FooterColumn>
          <FooterColumn label={`© ${new Date().getFullYear()} L63 Media`}>
            <ScrollToTopLink className={linkClass}>
              Till toppen <span aria-hidden>↑</span>
            </ScrollToTopLink>
          </FooterColumn>
        </div>

        {/* Flex centering, unlike text-center, keeps the wordmark centered when it's wider than the
            container: it overflows equally on both sides instead of only off the right */}
        <div
          aria-hidden
          className="@container mx-auto flex max-w-[120rem] justify-center px-2 sm:px-6 select-none"
        >
          <p className="mt-[-0.2em] mb-[-0.13em] font-display text-[22cqi] leading-none font-bold whitespace-nowrap text-foreground/2 uppercase">
            L63 Media
          </p>
        </div>
      </div>
    </footer>
  )
}

const linkClass = 'transition-colors hover:text-muted'

function FooterColumn({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-label text-muted uppercase">{label}</p>
      {children}
    </div>
  )
}
