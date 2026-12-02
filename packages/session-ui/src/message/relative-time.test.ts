import { expect, test } from "bun:test"
import { relativeTime, relativeTimeLabel } from "./relative-time"

const created = 1_735_689_600_000

const minute = 60_000

test("rounds down to the largest whole unit under a week", () => {
  expect(relativeTime(created, created + 59_999)).toEqual({ unit: "now" })
  expect(relativeTime(created, created + 2 * minute + 59_999)).toEqual({ unit: "minute", count: 2 })
  expect(relativeTime(created, created + 90 * minute)).toEqual({ unit: "hour", count: 1 })
  expect(relativeTime(created, created + 3 * 24 * 60 * minute)).toEqual({ unit: "day", count: 3 })
})

test("falls back to the date after a week and treats clock skew as now", () => {
  expect(relativeTime(created, created + 7 * 24 * 60 * minute)).toEqual({ unit: "date" })
  expect(relativeTime(created, created - minute)).toEqual({ unit: "now" })
})

const at = (...parts: [number, number, number, number, number]) => new Date(...parts).getTime()

test("labels a finished time until a week has passed, then names its date", () => {
  const start = at(2026, 9, 6, 12, 0)
  const locale = "en-US"

  expect(relativeTimeLabel(start, start + 30_000, start, locale)).toBe("now")
  expect(relativeTimeLabel(start, start + minute, start, locale)).toBe("1 minute ago")
  expect(relativeTimeLabel(start, start + 2 * minute, start, locale)).toBe("2 minutes ago")
  expect(relativeTimeLabel(start, start + 60 * minute, start, locale)).toBe("1 hour ago")
  expect(relativeTimeLabel(start, start + 2 * 24 * 60 * minute, start, locale)).toBe("2 days ago")

  const later = at(2026, 9, 14, 12, 0)
  const today = at(2026, 9, 14, 0, 0)

  expect(relativeTimeLabel(start, later, today, locale)).toBe("Oct 6, 12:00 PM")
  expect(relativeTimeLabel(start, later, today, locale, "day-first")).toBe("6 Oct, 12:00 PM")
})
