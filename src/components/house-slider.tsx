import Link from "next/link"
import { HouseScoreboard, LinkedHouseScoreboard } from "@/components/house-scoreboard"
import { Standings } from "@/components/standings"
import { houses, standingsDate } from "@/data/houses"
import { mascot } from "@/lib/media"
import styles from "@/app/houses/houses.module.css"

export function HouseSlider({ home = false }: { home?: boolean }) {
  const allHouses = houses.map((house) => ({ ...house, mascotPath: mascot(house.slug) }))
  const Scoreboard = home ? HouseScoreboard : LinkedHouseScoreboard
  const Title = home ? "h2" : "h1"

  return (
    <section
      className={`wrap ${styles.sliderSection}`}
      id={home ? "house-games" : "meet-the-houses"}
      aria-labelledby="house-games-title"
    >
      <header className={styles.sectionHeading}>
        <Title id="house-games-title" className={home ? styles.heading : styles.pageTitle}>
          House Games
        </Title>
        {home ? (
          <Link href="/houses" className={styles.textLink}>Explore House Games</Link>
        ) : (
          <p>Find your house, check the standings and see when the next games are on.</p>
        )}
      </header>
      <Scoreboard houses={allHouses}>
        <p className={styles.meta}>
          Sample standings · <time dateTime={standingsDate.iso}>{standingsDate.label}</time>
        </p>
        <Standings />
      </Scoreboard>
    </section>
  )
}
