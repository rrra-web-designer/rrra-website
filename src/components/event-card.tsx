import Image from "next/image"
import Link from "next/link"
import clock from "@iconify-icons/ph/clock"
import mapPin from "@iconify-icons/ph/map-pin"

import { PhosphorIcon } from "@/components/phosphor-icon"
import { eventImage } from "@/data/assets"
import { events, formatEventDate, residenceDate, type ResidenceEvent } from "@/data/events"

import styles from "./events.module.css"

export function EventCard({
  event,
  onOpen,
  layout = "grid",
}: {
  event: ResidenceEvent
  onOpen?: () => void
  layout?: "grid" | "row"
}) {
  const label = `Event details for ${event.title}`

  return (
    <article className={styles.card} data-layout={layout} data-category={event.category} data-slot="event-card">
      {layout === "grid" && (
        <div className={styles.cardMedia}>
          <Image
            src={eventImage(event.photo)}
            alt={event.alt}
            fill
            sizes="(max-width: 520px) 90vw, (max-width: 840px) 45vw, 400px"
          />
        </div>
      )}
      <time className={styles.eventDate} dateTime={event.date} aria-label={formatEventDate(event.date)}>
        <span>{formatEventDate(event.date, { month: "short" })}</span>
        <strong>{formatEventDate(event.date, { day: "numeric" })}</strong>
      </time>
      <div className={styles.eventName}>
        <h3>
          {onOpen ? (
            <button type="button" className={styles.eventLink} onClick={onOpen} aria-label={label}>
              {event.title}
            </button>
          ) : (
            <Link className={styles.eventLink} href={`/programming?event=${event.id}`} aria-label={label}>
              {event.title}
            </Link>
          )}
        </h3>
        <p>{event.category}</p>
      </div>
      <div className={styles.eventMeta}>
        <span><PhosphorIcon icon={clock} size={17} /> {event.time}</span>
        <span><PhosphorIcon icon={mapPin} size={17} /> {event.location}</span>
      </div>
    </article>
  )
}

export function ComingUp() {
  const today = residenceDate()
  const upcoming = events.filter((event) => event.date >= today).slice(0, 3)

  if (upcoming.length === 0) {
    return (
      <p className={styles.homeNote}>
        No upcoming sample events. <Link href="/programming">See the full calendar</Link>.
      </p>
    )
  }

  return (
    <>
      <p className={styles.homeNote}>Sample schedule. Confirm dates with RRRA.</p>
      <div className={styles.eventRows}>
        {upcoming.map((event) => (
          <EventCard key={event.id} event={event} layout="row" />
        ))}
      </div>
    </>
  )
}
