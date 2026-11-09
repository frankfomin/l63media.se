import { ViewTransition } from 'react'

// Fades the old page out, then the new one in, on every navigation, except navigations tagged
// 'menu' (links in the slide-down menu), which already have the menu's own animation.
// Belongs in page components, not layouts: layouts persist, so their enter/exit never fire.
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ menu: 'none', default: 'fade-in' }}
      exit={{ menu: 'none', default: 'fade-out' }}
      default="none"
    >
      {children}
    </ViewTransition>
  )
}
