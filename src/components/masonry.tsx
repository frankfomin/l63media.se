import { cn } from '@/lib/utils'
import { Children } from 'react'

/**
 * A masonry grid: 1 column on phones, 2 from sm up, of items with their own heights, packed without
 * row gaps. Image `sizes` in Galleriet and the BTS gallery assume these columns.
 * Uses CSS grid-lanes where the browser supports it (fills across, in reading order) and falls
 * back to CSS columns (fills each column top to bottom).
 */
export function Masonry({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'columns-1 sm:columns-2 lg:columns-2 gap-4',
        'supports-[display:grid-lanes]:[display:grid-lanes] supports-[display:grid-lanes]:grid-cols-1 lg:supports-[display:grid-lanes]:grid-cols-2',
        className,
      )}
    >
      {Children.map(children, (child) => (
        // Columns need a bottom margin between items (grid-lanes uses the gap instead), and an
        // item mustn't be split across two columns
        <div className="mb-4 break-inside-avoid supports-[display:grid-lanes]:mb-0">{child}</div>
      ))}
    </div>
  )
}
