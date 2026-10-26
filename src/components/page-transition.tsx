import { ViewTransition } from 'react'

// Fades the old page out, then the new one in, on every navigation.
// Belongs in page components, not layouts: layouts persist, so their enter/exit never fire.
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="fade-in" exit="fade-out" default="none">
      {children}
    </ViewTransition>
  )
}
