import type { Metadata } from "next"

import { EventBrowser } from "@/components/event-browser"
import { EventsGallery } from "@/components/events-gallery"
import styles from "@/components/events.module.css"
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
      <section className={`wrap ${styles.intro}`} aria-labelledby="programming-title">
        <h1 id="programming-title">Residence events</h1>
        <p>Find RRRA events, from study sessions and games nights to House Games.</p>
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
