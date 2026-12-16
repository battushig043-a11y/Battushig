const TZ = 'Asia/Ulaanbaatar'

const timeFormat = new Intl.DateTimeFormat('mn-MN', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false })
const dateFormat = new Intl.DateTimeFormat('mn-MN', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' })

export function formatTime(date: Date) {
  return timeFormat.format(date)
}

export function formatDate(date: Date) {
  return dateFormat.format(date)
}

export function formatDuration(start: Date, end: Date) {
  const minutes = Math.max(0, Math.round((end.getTime() - start.getTime()) / 60000))
  return `${Math.floor(minutes / 60)}ц ${minutes % 60}м`
}
