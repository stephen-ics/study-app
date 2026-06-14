export function formatTimer(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

export function formatClock(date: Date) {
  const hours = date.getHours()
  const displayHours = hours % 12 || 12
  const period = hours >= 12 ? 'PM' : 'AM'

  return `${String(displayHours).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')} ${period}`
}

export function formatDateLine(date: Date) {
  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date)
  const day = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
  }).format(date)
  const year = String(date.getFullYear()).slice(2)

  return `${weekday} | ${day} '${year}`
}
