import { Home } from '@/payload-types'
import { PayloadImage } from './payload-image'
import { SocialIcon } from './social-icons'
import { Button } from './button'
import Link from 'next/link'

export function SocialSection({ socials }: { socials: Home['socials'] }) {
  const socialAccounts = socials?.socialMedia
  return (
    <section aria-labelledby="social-heading" className="content-column flex flex-col gap-15">
      <h2 id="social-heading" className="text-h1 uppercase text-center">
        Se mer
      </h2>
      <ul className="border-b border-foreground/15">
        {socialAccounts?.map((account) => (
          <li
            key={account.handle}
            className="flex flex-col gap-5 border-t border-foreground/15 py-8 md:flex-row md:items-center md:justify-between md:gap-10"
          >
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="p-6 rounded-full">
                <PayloadImage
                  className="w-20 aspect-square object-contain"
                  media={account.image}
                  sizes="(min-width: 1024px) 80px, 56px"
                />
              </div>
              <h3 className="text-h2 lg:text-h1 font-sans break-all">{account.handle}</h3>
            </div>
            <ul className="flex flex-wrap gap-3">
              {account.links.map((link) => (
                <Link key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
                  <Button key={link.url}>
                    <SocialIcon platform={link.platform} />
                    {link.platform}
                    <span className="sr-only">{account.handle} (öppnas i en ny flik)</span>
                    <span
                      aria-hidden
                      className="text-muted transition-colors group-hover:text-background"
                    >
                      ↗
                    </span>
                  </Button>
                </Link>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
