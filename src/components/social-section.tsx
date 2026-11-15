import { SocialIcon } from './social-icons'

type Account = { handle: string; links: { platform: string; url: string }[] }

// Hardcoded rather than edited in the admin; the platform names pick the icon in social-icons
const accounts: Account[] = [
  {
    handle: '@lindskolds',
    links: [
      { platform: 'TikTok', url: 'https://www.tiktok.com/@lindskolds' },
      { platform: 'Instagram', url: 'https://www.instagram.com/lindskolds/' },
    ],
  },
  {
    handle: '@l63.media',
    links: [
      { platform: 'TikTok', url: 'https://www.tiktok.com/@l63.media' },
      { platform: 'Instagram', url: 'https://www.instagram.com/l63.media/' },
    ],
  },
]

export function SocialSection() {
  return (
    <section aria-labelledby="social-heading" className="flex flex-col gap-10 px-2 sm:px-6">
      <h2 id="social-heading" className="text-h1 uppercase text-center">
        Följ
      </h2>
      <ul className="border-b border-foreground/15">
        {accounts.map((account) => (
          <li
            key={account.handle}
            className="flex flex-col gap-5 border-t border-foreground/15 py-8 md:flex-row md:items-center md:justify-between md:gap-10"
          >
            <h3 className="text-h2 lg:text-h1 font-display uppercase break-all">
              {account.handle}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {account.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-12 items-center gap-2.5 rounded-3xl border px-5 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <SocialIcon platform={link.platform} />
                    {link.platform}
                    <span className="sr-only">
                      {account.handle} (öppnas i en ny flik)
                    </span>
                    <span aria-hidden className="text-muted transition-colors group-hover:text-background">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
