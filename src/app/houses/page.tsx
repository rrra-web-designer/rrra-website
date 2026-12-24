import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, Trophy } from "lucide-react"
import { HouseShowcase } from "@/components/house-showcase"
import { Standings } from "@/components/standings"
import { Button } from "@/components/ui/button"
import { mascot } from "@/lib/media"
import { events, formatEventDate, residenceDate } from "@/data/events"
import { eventImage } from "@/data/assets"
import Image from "next/image"
import { houseDirectory, houseResults, houses, standingsDate } from "@/data/houses"
import styles from "./houses.module.css"

export const metadata: Metadata = {
  title: "House Games",
  description: "Meet Carleton residence’s twelve houses and explore House Games competitions and standings.",
}

export const dynamic = "force-dynamic"

const podiumLabels = ["1st", "2nd", "3rd"]

export default function HouseGames() {
  const today = residenceDate()
  const competitions = events.filter((event) => event.category === "House Games" && event.date >= today)
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="house-games-title">
        <div className={"wrap " + styles.heroLayout}>
          <div className={styles.heroCopy}>
            <p className={styles.heroContext}>Carleton Residence</p>
            <h1 id="house-games-title">
              House
              <br />
              Games<span>.</span>
            </h1>
            <p>Twelve houses. A year of friendly competition. Find your team and get in the game.</p>
            <div className={styles.heroLinks}>
              <Button asChild className={styles.heroButton}>
                <Link href="#meet-the-houses">
                  Find your house <ArrowDown size={18} />
                </Link>
              </Button>
              <Link className={styles.heroTextLink} href="#competitions">
                See competitions <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <section className={styles.scoreboard} aria-labelledby="podium-title">
            <div className={styles.scoreboardTitle}>
              <div>
                <h2 id="podium-title">On the podium</h2>
                <p>
                  Sample standings <span aria-hidden="true">·</span>{" "}
                  <time dateTime={standingsDate.iso}>{standingsDate.label}</time>
                </p>
              </div>
              <Trophy size={30} aria-hidden="true" />
            </div>
            <ol className={styles.podium}>
              {houses.slice(0, 3).map((house) => (
                <li
                  className={styles.podiumPlace}
                  key={house.slug}
                  style={{ "--house": house.color, "--house-ink": house.ink } as CSSProperties}
                >
                  <span>{podiumLabels[house.rank - 1]}</span>
                  <strong>{house.name}</strong>
                  <span>{house.points.toLocaleString("en-CA")} pts</span>
                </li>
              ))}
            </ol>
            <a href="#standings" className={styles.scoreboardLink}>
              Full points standings <ArrowDown size={17} />
            </a>
          </section>
        </div>
      </section>

      <section id="meet-the-houses" className={"wrap " + styles.section} aria-labelledby="houses-title">
        <div className={styles.sectionHeading}>
          <h2 id="houses-title">Meet the houses</h2>
          <p>Choose your house to see its standings and find your RRRA councillor.</p>
        </div>
        <HouseShowcase
          houses={houseDirectory.map((house) => ({ ...house, mascotPath: mascot(house.slug) }))}
        />
      </section>

      <div className={styles.scoresSection}>
        <div className={"wrap " + styles.scoresLayout}>
          <section id="standings" aria-labelledby="standings-title">
            <h2 id="standings-title">Points standings</h2>
            <p className={styles.sampleNote}>
              Sample standings <span aria-hidden="true">·</span>{" "}
              <time dateTime={standingsDate.iso}>{standingsDate.label}</time>
            </p>
            <Standings />
          </section>
          <section aria-labelledby="results-title">
            <h2 id="results-title">Recent results</h2>
            <p className={styles.sampleNote}>Sample competition results</p>
            <ul className={styles.results}>
              {houseResults.map((result) => (
                <li key={result.name}>
                  <div className={styles.resultTitle}>
                    <h3>{result.name}</h3>
                    <time dateTime={result.date}>{result.dateLabel}</time>
                  </div>
                  <ol className={styles.winners} aria-label={result.name + " podium"}>
                    {result.winners.map((slug, index) => {
                      const house = houses.find((candidate) => candidate.slug === slug)!
                      return (
                        <li key={slug} style={{ background: house.color, color: house.ink }}>
                          {podiumLabels[index]} {house.name}
                        </li>
                      )
                    })}
                  </ol>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section id="competitions" className={"wrap " + styles.section} aria-labelledby="competitions-title">
        <div className={styles.sectionHeading}>
          <h2 id="competitions-title">Upcoming competitions</h2>
          <p>Sample calendar. Check with RRRA for confirmed dates.</p>
        </div>
        {competitions.length === 0 && <p>There are no upcoming competitions on the calendar.</p>}
        {competitions.map((event) => (
          <div className={styles.competition} key={event.id}>
            <div className={styles.competitionMark}>
              <Image
                src={eventImage(event.photo)}
                alt={event.alt}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div>
              <h3>{event.title}</h3>
              <p>
                {formatEventDate(event.date)} · {event.time} · {event.location}
              </p>
            </div>
            <Button asChild className={styles.competitionButton}>
              <Link href={"/programming?event=" + event.id}>
                Registration details <ArrowUpRight size={18} />
              </Link>
            </Button>
          </div>
        ))}
        <Link className={styles.textLink} href="/programming?category=House%20Games">
          Browse House Games events <ArrowUpRight size={16} />
        </Link>
      </section>
    </div>
  )
}
