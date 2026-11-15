import Link from 'next/link'
import { PageTransition } from '@/components/page-transition'

export default function NotFound() {
  return (
    <PageTransition>
      <main className="mx-auto max-w-6xl px-2 sm:px-6 pt-40 pb-8">
        <h1>404</h1>
        <p className="my-4">This page could not be found.</p>
        <Link href="/" className="underline">
          Go home
        </Link>
      </main>
    </PageTransition>
  )
}
