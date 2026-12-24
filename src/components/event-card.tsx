import { ArrowUpRight, Clock3, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { eventImage } from "@/data/assets"
import { events, formatEventDate, residenceDate, type ResidenceEvent } from "@/data/events"

import styles from "./events.module.css"

export function EventCard({ event, onOpen }: { event: ResidenceEvent; onOpen?: () => void }) {
  const details = (
    <>
      Event details <ArrowUpRight size={17} aria-hidden="true" />
    </>
  )

  return (
    <Card className={styles.card} data-category={event.category} data-slot="event-card">
      <div className={styles.cardMedia}>
        <Image
          src={eventImage(event.photo)}
          alt={event.alt}
          fill
          sizes="(max-width: 600px) 95vw, (max-width: 900px) 46vw, 400px"
        />
        <time className={styles.dateStamp} dateTime={event.date}>
          <span>{formatEventDate(event.date, { month: "short" })}</span>
          <strong>{formatEventDate(event.date, { day: "numeric" })}</strong>
        </time>
      </div>
      <div className={styles.cardBody}>
        <Badge className={styles.category}>{event.category}</Badge>
        <h3>{event.title}</h3>
        <div className={styles.cardMeta}>
          <span>
            <Clock3 aria-hidden="true" /> {event.time}
          </span>
          <span>
            <MapPin aria-hidden="true" /> {event.location}
          </span>
        </div>
        {onOpen ? (
          <button
            type="button"
            className={styles.cardLink}
            onClick={onOpen}
            aria-label={`Event details for ${event.title}`}
          >
            {details}
          </button>
        ) : (
          <Link
            className={styles.cardLink}
            href={`/programming?event=${event.id}`}
            aria-label={`Event details for ${event.title}`}
          >
            {details}
          </Link>
        )}
      </div>
    </Card>
  )
}

export function ComingUp() {
  const today = residenceDate()
  const upcoming = events.filter((event) => event.date >= today).slice(0, 3)

  if (upcoming.length === 0) {
    return (
      <p className={styles.homeNote}>
        No upcoming sample events. <Link href="/programming">Explore residence programming</Link>.
      </p>
    )
  }

  return (
    <>
      <p className={styles.homeNote}>Sample events · Preview the residence calendar</p>
      <div className={styles.eventGrid}>
        {upcoming.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </>
  )
}
