type Shift = readonly [number, number] | null
type Exception = { label: string; start: string; end: string; shift: Shift }
type Schedule = { week: Shift[]; exceptions: Exception[] }

const weekdays: Shift = [9, 17]
export const office: Schedule = {
  week: [weekdays, weekdays, weekdays, weekdays, weekdays, null, null],
  exceptions: [],
}

// Preview only. Replace with the store team's published term schedule.
const shopDay: Shift = [10, 22]
export const storeSchedule: Schedule = {
  week: [shopDay, shopDay, shopDay, shopDay, shopDay, [12, 20], [12, 20]],
  exceptions: [
    { label: "Winter closure", start: "2026-12-24", end: "2027-01-03", shift: null },
    { label: "Exam hours", start: "2026-12-10", end: "2026-12-23", shift: [10, 20] },
  ],
}

const ottawa = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
})

export function openNow(schedule: Schedule, now: Date) {
  const parts = Object.fromEntries(ottawa.formatToParts(now).map(({ type, value }) => [type, value]))
  const date = [parts.year, parts.month, parts.day].join("-")
  const day = (new Date(date).getUTCDay() + 6) % 7
  const override = schedule.exceptions.find(({ start, end }) => start <= date && date <= end)
  const shift = override ? override.shift : schedule.week[day]
  return !!shift && Number(parts.hour) >= shift[0] && Number(parts.hour) < shift[1]
}

export function shiftLabel(shift: Shift) {
  if (!shift) return "Closed"
  return shift.map((hour) => `${hour % 12 || 12} ${hour < 12 ? "am" : "pm"}`).join(" – ")
}

export const officeHours = "Monday to Friday, " + shiftLabel(weekdays) + " (Ottawa time)"
