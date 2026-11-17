import type { Metadata } from 'next'
import React from 'react'
import localFont from 'next/font/local'
import './globals.css'
import { cn } from '@/lib/utils'
import { ThemeProvider } from '@/components/theme-provider'
import { getFooter, getNav } from '@/lib/cms'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'L63 Media',
  description: 'Portfolio',
}

const satoshi = localFont({
  src: '../../../public/fonts/satoshi-variable.woff2',
  variable: '--font-satoshi',
  weight: '300 900',
})

const neco = localFont({
  src: '../../../public/fonts/neco-variable.woff2',
  variable: '--font-neco',
  weight: '400 900',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Side by side rather than one after the other
  const [nav, footer] = await Promise.all([getNav(), getFooter()])

  return (
    <html
      lang="sv"
      suppressHydrationWarning
      className={cn('h-full', 'antialiased ', satoshi.variable, neco.variable)}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <Nav nav={nav} />
          {children}
          <Footer footer={footer.footer} />
        </ThemeProvider>
      </body>
    </html>
  )
}
