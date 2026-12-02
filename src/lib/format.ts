// Date and time formatting. Everything is shown in Eastern Time.

import { DEMO_NOW, TIME_ZONE } from '../data/program'

const shortDate = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

const longDate = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

const time = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hour: 'numeric',
  minute: '2-digit',
})

const ymd = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** "Sun, Feb 14" */
export function formatDate(iso: string): string {
  return shortDate.format(new Date(iso))
}

/** "Sunday, February 14, 2027" */
export function formatLongDate(iso: string): string {
  return longDate.format(new Date(iso))
}

/** "4:00 PM ET" */
export function formatTime(iso: string): string {
  return `${time.format(new Date(iso))} ET`
}

/** "Sun, Feb 14 · 4:00 PM ET" */
export function formatDateTime(iso: string): string {
  return `${formatDate(iso)} · ${formatTime(iso)}`
}

/** The Eastern calendar date, "2027-02-14". */
export function easternDateKey(iso: string): string {
  return ymd.format(new Date(iso))
}

/** The Eastern month, "2027-02". */
export function easternMonthKey(iso: string): string {
  return easternDateKey(iso).slice(0, 7)
}

/** "today", "tomorrow", "in 6 days", "yesterday", "4 days ago" */
export function relativeDay(iso: string, now: string = DEMO_NOW): string {
  const toDays = (key: string) => {
    const [y, m, d] = key.split('-').map(Number)
    return Date.UTC(y, m - 1, d) / 86_400_000
  }
  const diff = toDays(easternDateKey(iso)) - toDays(easternDateKey(now))
  if (diff === 0) return 'today'
  if (diff === 1) return 'tomorrow'
  if (diff === -1) return 'yesterday'
  return diff > 0 ? `in ${diff} days` : `${-diff} days ago`
}
