import { useEffect, useState } from 'react'
import { formatClock, formatDateLine } from '../lib/time'

export function ClockWidget() {
  const [now, setNow] = useState(() => new Date('2026-06-06T16:44:35-07:00'))

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(intervalId)
  }, [])

  const [time, period] = formatClock(now).split(' ')
  const progress =
    ((now.getHours() * 60 + now.getMinutes()) / (24 * 60)) * 100

  return (
    <aside className="datetimeWrapper mainLook" aria-label="Current time">
      <div>
        <span className="datetimeWrapper__time">{time}</span>
        {' '}
        <span className="datetimeWrapper__period">{period}</span>
      </div>
      <p>{formatDateLine(now)}</p>
      <div className="datetimeWrapper__progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
    </aside>
  )
}
