'use client'

import { useEffect, useState } from 'react'

const timeFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Stockholm',
  hour: '2-digit',
  minute: '2-digit',
})

export function LocalTime({ place }: { place: string }) {
  // Only set in the browser; a server render could be minutes old by the time it's seen
  const [time, setTime] = useState<string>()

  useEffect(() => {
    const tick = () => setTime(timeFormat.format(new Date()))
    tick()
    // React skips the re-render while the minute is unchanged
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <p>
      {place}
      {time && (
        <>
          , <time className="tabular-nums">{time}</time>
        </>
      )}
    </p>
  )
}
