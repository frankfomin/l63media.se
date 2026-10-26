import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="my-4">This page could not be found.</p>
      <Link href="/" className="underline">
        Go home
      </Link>
    </main>
  )
}
