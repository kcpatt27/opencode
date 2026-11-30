/**
 * Names a message's day relatively to `today` (any time on the current day, such as `useToday()`): Today and
 * Yesterday, then day-month this year, then day-month-year. `bareToday` leaves today's time on its own, for places
 * where an unqualified time already reads as today.
 */
export function messageTime(time: number, today: number, locale: string, options: { bareToday?: boolean } = {}) {
  const date = new Date(time)
  const now = new Date(today)
  const midnight = (value: Date) => new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime()
  const days = Math.round((midnight(now) - midnight(date)) / 86_400_000)
  const clock = new Intl.DateTimeFormat(locale, { timeStyle: "short" }).format(date)
  const shortClock = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }).format(date)

  if (days === 0 && options.bareToday) return clock

  if (days === 0 || days === 1) {
    const day = new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(-days, "day")

    return `${day[0]?.toLocaleUpperCase(locale)}${day.slice(1)}, ${clock}`
  }

  const dayOfMonth = new Intl.DateTimeFormat(locale, { day: "numeric" }).format(date)
  const month = new Intl.DateTimeFormat(locale, { month: "short" }).format(date)
  const dateLabel = `${dayOfMonth} ${month}`

  if (date.getFullYear() === now.getFullYear()) return `${dateLabel}, ${shortClock}`

  return `${dateLabel} ${date.getFullYear()}, ${clock}`
}
