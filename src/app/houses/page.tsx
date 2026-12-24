import type { Metadata } from "next"
import Link from "next/link"
import { HouseSlider } from "@/components/house-slider"
import { events, formatEventDate, residenceDate } from "@/data/events"
import { houseResults, houses } from "@/data/houses"
import styles from "./houses.module.css"

export const metadata: Metadata = {
  title: "House Games",
  description: "Meet Carleton residence’s twelve houses and explore House Games competitions and standings.",
}

export const dynamic = "force-dynamic"

export default function HouseGames() {
  const today = residenceDate()
  const competitions = events.filter((event) => event.category === "House Games" && event.date >= today)

  return (
    <>
      <HouseSlider />
      <div className={`wrap ${styles.activity}`}>
        <section id="competitions" aria-labelledby="competitions-title">
          <h2 id="competitions-title" className={styles.heading}>Upcoming competitions</h2>
          <p className={styles.meta}>Sample calendar. Check with RRRA for confirmed dates.</p>
          {competitions.length === 0 && <p className={styles.activityEmpty}>No upcoming competitions are listed.</p>}
          <ul className={styles.activityList}>
            {competitions.map((event) => (
              <li key={event.id}>
                <Link href={"/programming?event=" + event.id} className={styles.textLink}>
                  {event.title}
                </Link>
                <p className={styles.meta}>
                  <time dateTime={event.date}>{formatEventDate(event.date)}</time> · {event.time}
                </p>
                <p>{event.location}</p>
              </li>
            ))}
          </ul>
          <Link className={styles.textLink} href="/programming?category=House%20Games">
            Browse House Games events
          </Link>
        </section>
        <section aria-labelledby="results-title">
          <h2 id="results-title" className={styles.heading}>Recent results</h2>
          <p className={styles.meta}>Sample competition results</p>
          <ul className={styles.activityList}>
            {houseResults.map((result) => (
              <li key={result.name}>
                <div className={styles.resultTitle}>
                  <h3>{result.name}</h3>
                  <time dateTime={result.date} className={styles.meta}>{result.dateLabel}</time>
                </div>
                <ol className={styles.winners} aria-label={result.name + " podium"}>
                  {result.winners.map((slug) => (
                    <li key={slug}>{houses.find((house) => house.slug === slug)?.name}</li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
