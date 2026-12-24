import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Trophy,
  Star,
  HandHeart,
  Newspaper,
  Camera,
  CalendarDays,
} from "lucide-react"
import { OfficeStatus } from "@/components/office-status"
import { QuickAccessGrid } from "@/components/quick-access-grid"
import { Standings } from "@/components/standings"
import { ComingUp } from "@/components/event-card"
import { MediaFrame } from "@/components/media-frame"
import { houseDirectory, standingsDate } from "@/data/houses"
import { news } from "@/data/news"
import { volunteer, instagram } from "@/data/rrra"
import { eventImage } from "@/data/assets"
import { media } from "@/lib/media"
import styles from "./home.module.css"

export const revalidate = 3600

function Hero() {
  const main = media("hero-main")
  const side = media("hero-side-1")
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.welcome}`}>
        <div className={styles.intro}>
          <OfficeStatus />
          <h1>
            Welcome to the
            <br />
            <span>neighbourhood</span>
          </h1>
          <p>
            We’re RRRA, your residence association at Carleton University. Run by residents, for residents.
          </p>
          <Link className={styles.cta} href="/about">
            About RRRA <ArrowRight size={19} />
          </Link>
        </div>
        <div className={styles.collage}>
          <Link className={styles.snapshot} href="/programming" aria-label="Explore residence events">
            <Image
              src={main ?? eventImage(10)}
              alt={main ? "Life in residence" : "Two students laughing on a walk together"}
              fill
              priority
              sizes="(max-width: 700px) 85vw, 45vw"
            />
          </Link>
          <Link
            className={styles.concert}
            href="/programming?category=Social"
            aria-label="Explore social events"
          >
            <Image
              src={side ?? eventImage(1)}
              alt={side ? "Residence social" : "A crowd underneath bright stage lights"}
              fill
              sizes="(max-width: 700px) 38vw, 18vw"
            />
          </Link>
          <div className={styles.sticker} aria-hidden="true">
            <i />
            <b />
          </div>
          <MediaFrame slot="hero-side-2" alt="" className={styles.backPaper} />
          <span className={styles.shine} aria-hidden>
            <i />
          </span>
        </div>
      </div>
    </section>
  )
}

const roles = [
  {
    name: "Programming Assistant",
    icon: CalendarDays,
    href: "mailto:info@rrra.ca?subject=Programming%20Assistant%20opportunities",
  },
  {
    name: "Media Assistant",
    icon: Camera,
    href: "mailto:info@rrra.ca?subject=Media%20Assistant%20opportunities",
  },
  { name: "2026/27 volunteer team", icon: HandHeart, href: volunteer },
]

export default function Home() {
  return (
    <div className={styles.home}>
      <Hero />
      <QuickAccessGrid />
      <section className={`wrap ${styles.upcoming}`}>
        <div className={styles.heading}>
          <h2>Coming up</h2>
          <Link href="/programming">
            All events <ArrowRight size={19} />
          </Link>
        </div>
        <ComingUp />
      </section>
      <section className={styles.games}>
        <div className={`wrap ${styles.gameGrid}`}>
          <div>
            <div className={styles.gamesLabel}>
              <Trophy size={22} /> House Games
            </div>
            <h2>
              Twelve houses,
              <br />
              one neighbourhood.
            </h2>
            <div className={styles.houseLinks}>
              {houseDirectory.map((house) => (
                <Link
                  key={house.slug}
                  href={"/houses?house=" + house.slug}
                  style={{ backgroundColor: house.color, color: house.ink }}
                >
                  {house.name}
                </Link>
              ))}
            </div>
            <Link className={styles.cta} href="/houses">
              Explore House Games <ArrowRight size={19} />
            </Link>
          </div>
          <div className={styles.leaders}>
            <h3>Top five</h3>
            <p>Sample standings · {standingsDate.label}</p>
            <Standings limit={5} />
            <Link href="/houses#standings">
              Full standings <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className={`wrap ${styles.updates}`}>
        <div>
          <div className={styles.heading}>
            <h2>Community updates</h2>
          </div>
          {news.map((item) => (
            <Link className={styles.story} href={"/news?article=" + item.id + "#article"} key={item.id}>
              {item.title} <ArrowUpRight />
            </Link>
          ))}
        </div>
        <Link href="/news#archive" className={styles.cover}>
          <MediaFrame slot="news-cover-2026" className={styles.coverMedia} alt="RRRA newsletter cover" />
          <Newspaper size={50} />
          <span>
            Newsletter archive <ArrowRight />
          </span>
        </Link>
      </section>
      <section className={`wrap ${styles.social}`}>
        <div className={styles.heading}>
          <h2>Life in residence</h2>
          <a href={instagram}>
            <Instagram size={19} /> @rrra.cu
          </a>
        </div>
        <div className={styles.strip}>
          {[1, 2, 3, 4].map((n) => (
            <a key={n} href={instagram} aria-label="View RRRA on Instagram">
              <MediaFrame
                slot={"instagram-" + n}
                className={styles.socialMedia}
                alt="From RRRA on Instagram"
              />
              {n === 3 ? <Star /> : <Instagram />}
            </a>
          ))}
        </div>
      </section>
      <section className={styles.roles} id="get-involved">
        <div className="wrap">
          <h2>Get involved</h2>
          <div className={styles.roleList}>
            {roles.map(({ name, href, icon: Icon }) => (
              <a key={name} href={href}>
                <Icon size={32} />
                <strong>{name}</strong>
                <span>
                  {href === volunteer ? "Volunteer application" : "Ask about openings"}{" "}
                  <ArrowUpRight size={18} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
