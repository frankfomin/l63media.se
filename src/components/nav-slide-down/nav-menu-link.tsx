import Link from 'next/link'

/** A menu link with the label and a stacked copy, for the hover roll in useMenuAnimation */
export function NavMenuLink({
  href,
  label,
  onClick,
  onRollIn,
}: {
  href: string
  label: string
  onClick: () => void
  onRollIn: () => void
}) {
  return (
    <Link
      // w-fit: only the text itself triggers the hover, not the whole row.
      // Capped by the screen width on phones so the longest label still fits on one line
      className="nav-link group relative w-fit hover:cursor-pointer text-display max-sm:text-[min(13vw,var(--text-display))] font-display uppercase overflow-hidden"
      href={href}
      // Tags the navigation so PageTransition skips its fade: it doesn't go well with the menu
      transitionTypes={['menu']}
      onClick={onClick}
      onMouseEnter={onRollIn}
      // Keyboard users get the same effect when tabbing through the links
      onFocus={onRollIn}
    >
      {/* group-hover on the link, not hover on each span: the copy sits on top and takes the
          mouse, so the label underneath would never count as hovered */}
      <span className="nav-label block group-hover:text-muted transition-colors">
        {label}
      </span>
      {/* Copy stacked on top that rolls in on hover; hidden from screen readers so the label
          isn't read twice */}
      <span
        className="nav-label-hover group-hover:text-muted transition-colors absolute inset-0"
        aria-hidden
      >
        {label}
      </span>
    </Link>
  )
}
