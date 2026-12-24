"use client"

import { useEffect, useState } from "react"
import { office, openNow, shiftLabel, storeSchedule } from "@/lib/hours"

export function OfficeStatus({ store = false }: { store?: boolean }) {
  const [open, setOpen] = useState<boolean>()
  useEffect(() => {
    const refresh = () => setOpen(openNow(store ? storeSchedule : office, new Date()))
    refresh()
    const timer = setInterval(refresh, 15000)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [store])
  return (
    <span className="office-status" data-open={open}>
      {store ? "Store preview" : "RRRA office"} · {open === undefined ? "Hours" : open ? "Open" : "Closed"}
    </span>
  )
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export function Hours({ store = false }: { store?: boolean }) {
  const schedule = store ? storeSchedule : office
  return (
    <div className="schedule">
      {store && <p>Sample hours. Check with RRRA before visiting.</p>}
      <dl>
        {schedule.week.map((shift, i) => (
          <div key={days[i]}>
            <dt>{days[i]}</dt>
            <dd>{shiftLabel(shift)}</dd>
          </div>
        ))}
        {schedule.exceptions.map((item) => (
          <div key={item.start}>
            <dt>
              {item.label}
              <br />
              <small>
                {item.start} – {item.end}
              </small>
            </dt>
            <dd>{shiftLabel(item.shift)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
