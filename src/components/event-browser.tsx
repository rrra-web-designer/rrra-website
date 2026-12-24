"use client"

import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  LayoutGrid,
  List,
  MapPin,
} from "lucide-react"
import Image from "next/image"
import { useRef, useState } from "react"

import { EventCard } from "@/components/event-card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { eventImage } from "@/data/assets"
import { eventCategories, events, formatEventDate, type ResidenceEvent } from "@/data/events"

import styles from "./events.module.css"

type Category = (typeof eventCategories)[number]
type View = "Grid" | "List" | "Month"

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const views = [
  { label: "Grid", Icon: LayoutGrid },
  { label: "List", Icon: List },
  { label: "Month", Icon: CalendarDays },
] as const

function matchesCategory(event: ResidenceEvent, category: Category) {
  return category === "All" || event.category === category
}

function EventMonth({
  events,
  month,
  onMonth,
  onSelect,
}: {
  events: ResidenceEvent[]
  month: Date
  onMonth: (month: Date) => void
  onSelect: (event: ResidenceEvent) => void
}) {
  const year = month.getUTCFullYear()
  const monthIndex = month.getUTCMonth()
  const offset = month.getUTCDay()
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
  const monthLabel = formatEventDate(month.toISOString(), { month: "long", year: "numeric" })
  const monthEvents = events.filter((event) => event.date.startsWith(month.toISOString().slice(0, 7)))
  const [selectedDate, setSelectedDate] = useState("")
  const dayEvents = monthEvents.filter((event) => event.date === selectedDate)

  function changeMonth(direction: number) {
    setSelectedDate("")
    onMonth(new Date(Date.UTC(year, monthIndex + direction, 1)))
  }

  return (
    <div className={styles.month}>
      <div className={styles.monthHeader}>
        <h3 aria-live="polite">{monthLabel}</h3>
        <div className={styles.controls} aria-label="Choose month" role="group">
          <button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next month" onClick={() => changeMonth(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={styles.monthGrid} aria-label={monthLabel}>
        {weekdays.map((day) => (
          <span className={styles.weekday} key={day}>
            {day}
          </span>
        ))}
        {Array.from({ length: Math.ceil((offset + daysInMonth) / 7) * 7 }, (_, index) => {
          const day = index - offset + 1
          const outsideMonth = day < 1 || day > daysInMonth
          const eventsOnDay = monthEvents.filter((event) => Number(event.date.slice(8, 10)) === day)

          return (
            <div className={styles.day} key={index} data-has-events={eventsOnDay.length > 0}>
              {!outsideMonth && (
                <>
                  {eventsOnDay.length ? (
                    <button
                      className={styles.mobileDate}
                      type="button"
                      aria-label={`${day} ${monthLabel}, ${eventsOnDay.length} events`}
                      aria-pressed={dayEvents.length > 0 && eventsOnDay[0].date === selectedDate}
                      onClick={() =>
                        setSelectedDate(selectedDate === eventsOnDay[0].date ? "" : eventsOnDay[0].date)
                      }
                    >
                      {day}
                    </button>
                  ) : null}
                  <span>{day}</span>
                  {eventsOnDay.map((event) => (
                    <button
                      type="button"
                      data-category={event.category}
                      key={event.id}
                      onClick={() => onSelect(event)}
                    >
                      {event.title}
                    </button>
                  ))}
                </>
              )}
            </div>
          )
        })}
      </div>
      {monthEvents.length > 0 ? (
        <ul className={styles.monthAgenda} aria-live="polite" aria-label={`Events in ${monthLabel}`}>
          {(dayEvents.length ? dayEvents : monthEvents).map((event) => (
            <li key={event.id}>
              <button type="button" onClick={() => onSelect(event)}>
                <time dateTime={event.date}>
                  {formatEventDate(event.date, { month: "short", day: "numeric" })}
                </time>
                <span>{event.title}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty} role="status">
          No sample events in {monthLabel} for this filter.
        </p>
      )}
    </div>
  )
}

export function EventBrowser({
  initialCategory,
  initialEvent,
  today,
}: {
  initialCategory: Category
  initialEvent?: ResidenceEvent
  today: string
}) {
  const [category, setCategory] = useState(initialCategory)
  const [view, setView] = useState<View>("Grid")
  const [selected, setSelected] = useState(initialEvent)
  const [detailOpen, setDetailOpen] = useState(Boolean(initialEvent))
  const firstDate =
    events.find((event) => event.date >= today && matchesCategory(event, initialCategory))?.date ?? today
  const [month, setMonth] = useState(() => new Date(`${(initialEvent?.date ?? firstDate).slice(0, 7)}-01`))
  const origin = useRef<HTMLElement | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const filtered = events.filter((event) => matchesCategory(event, category))
  const upcoming = filtered.filter((event) => event.date >= today)
  const past = filtered.filter((event) => event.date < today).reverse()

  function selectEvent(event: ResidenceEvent) {
    origin.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setSelected(event)
    setDetailOpen(true)
  }

  return (
    <section id="calendar" className={`wrap ${styles.schedule}`} aria-labelledby="event-calendar-title">
      <h2 id="event-calendar-title" tabIndex={-1} ref={heading}>
        Event calendar
      </h2>
      <p className={styles.sampleNote}>Sample events and dates. Contact RRRA for current programming.</p>
      <div className={styles.toolbar}>
        <div className={styles.controls} role="group" aria-label="Filter events by category">
          {eventCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className={styles.controls} role="group" aria-label="Calendar view">
          {views.map(({ label, Icon }) => (
            <button key={label} type="button" aria-pressed={view === label} onClick={() => setView(label)}>
              <Icon size={16} aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
      </div>
      {view !== "Month" ? (
        <div className={view === "List" ? styles.list : undefined}>
          <p role="status" className={styles.resultCount}>
            {upcoming.length
              ? `${upcoming.length} upcoming sample ${upcoming.length === 1 ? "event" : "events"}`
              : "No upcoming sample events for this filter."}
          </p>
          {upcoming.length > 0 && (
            <div className={styles.eventGrid}>
              {upcoming.map((event) => (
                <EventCard key={event.id} event={event} onOpen={() => selectEvent(event)} />
              ))}
            </div>
          )}
          {past.length > 0 && (
            <details className={styles.pastEvents}>
              <summary>Past sample events ({past.length})</summary>
              <div className={styles.eventGrid}>
                {past.map((event) => (
                  <EventCard key={event.id} event={event} onOpen={() => selectEvent(event)} />
                ))}
              </div>
            </details>
          )}
        </div>
      ) : (
        <EventMonth
          key={category}
          events={filtered}
          month={month}
          onMonth={setMonth}
          onSelect={selectEvent}
        />
      )}
      <Dialog
        open={detailOpen}
        onOpenChange={(open) => {
          setDetailOpen(open)
          if (!open && initialEvent) {
            const url = new URL(window.location.href)
            url.searchParams.delete("event")
            window.history.replaceState(null, "", url)
          }
        }}
      >
        <DialogContent
          className={styles.detail}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            if (origin.current?.isConnected) origin.current.focus()
            else heading.current?.focus()
          }}
        >
          {selected && (
            <>
              <div className={styles.detailPhoto}>
                <Image
                  src={eventImage(selected.photo)}
                  alt={selected.alt}
                  fill
                  priority
                  sizes="(max-width: 600px) 90vw, 510px"
                />
              </div>
              <div className={styles.detailBody} data-category={selected.category}>
                <Badge className={styles.category}>{selected.category} · Sample event</Badge>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.description}</DialogDescription>
                <div className={styles.detailMeta}>
                  <span>
                    <CalendarDays aria-hidden="true" />{" "}
                    <time dateTime={selected.date}>{formatEventDate(selected.date)}</time>
                  </span>
                  <span>
                    <Clock3 aria-hidden="true" /> {selected.time}
                  </span>
                  <span>
                    <MapPin aria-hidden="true" /> {selected.location}
                  </span>
                </div>
                <a
                  className={styles.registration}
                  href={`mailto:info@rrra.ca?subject=${encodeURIComponent(`Programming inquiry: ${selected.title}`)}`}
                >
                  {selected.date < today ? "Ask about this event" : "Ask about registration"}{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
