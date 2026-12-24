import { ArrowDown } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"

import { EventBrowser } from "@/components/event-browser"
import { EventsGallery } from "@/components/events-gallery"
import styles from "@/components/events.module.css"
import { eventImage } from "@/data/assets"
import { eventCategories, events, residenceDate } from "@/data/events"

export const metadata: Metadata = {
  title: "Programming",
  description: "Explore residence events, House Games, study sessions and more with RRRA.",
}

type ProgrammingQuery = Promise<{ category?: string | string[]; event?: string | string[] }>

export default async function ProgrammingPage({ searchParams }: { searchParams: ProgrammingQuery }) {
  const query = await searchParams
  const category = eventCategories.find((item) => item === query.category) ?? "All"
  const event = events.find((item) => item.id === query.event)

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>RRRA Programming</p>
            <h1>
              See you
              <br /> <span>out there.</span>
            </h1>
            <p className={styles.heroIntro}>
              A study break, a game night, a chance to meet your neighbours. Find your next reason to get out
              of your room.
            </p>
            <a className={styles.heroLink} href="#calendar">
              Explore the calendar <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <div className={styles.heroPrint}>
            <Image
              src={eventImage(8)}
              alt="Friends laugh together at an outdoor picnic"
              fill
              sizes="(max-width: 700px) 90vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>
      <EventBrowser
        key={`${category}:${event?.id ?? ""}`}
        initialCategory={category}
        initialEvent={event}
        today={residenceDate()}
      />
      <EventsGallery />
    </div>
  )
}
