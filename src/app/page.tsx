import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import instagramIcon from "@iconify-icons/ph/instagram-logo"
import newsletterIcon from "@iconify-icons/ph/newspaper-clipping"
import volunteeringIcon from "@iconify-icons/ph/hand-heart"

import { OfficeStatus } from "@/components/office-status"
import { QuickAccessGrid } from "@/components/quick-access-grid"
import { HouseSlider } from "@/components/house-slider"
import { ComingUp } from "@/components/event-card"
import { MediaFrame } from "@/components/media-frame"
import { PhosphorIcon } from "@/components/phosphor-icon"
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
    href: "mailto:info@rrra.ca?subject=Programming%20Assistant%20opportunities",
  },
  {
    name: "Media Assistant",
    href: "mailto:info@rrra.ca?subject=Media%20Assistant%20opportunities",
  },
  { name: "2026/27 volunteer team", href: volunteer },
] as const

export default function Home() {
  const socialSlots = [1, 2, 3, 4].map((n) => `instagram-${n}`).filter((slot) => media(slot))
  const newsletterCover = media("news-cover-2026")

  return (
    <div className={styles.home}>
      <Hero />
      <QuickAccessGrid />
      <section className={`wrap ${styles.upcoming}`} aria-labelledby="home-events">
        <div className={styles.heading}>
          <h2 id="home-events">Coming up</h2>
          <Link href="/programming">All events</Link>
        </div>
        <ComingUp />
      </section>
      <HouseSlider home />
      <section className={`wrap ${styles.updates}`} aria-labelledby="home-news">
        <div>
          <div className={styles.heading}>
            <h2 id="home-news">Residence news</h2>
            <Link href="/news">All news</Link>
          </div>
          <ul className={styles.stories}>
            {news.map((item) => (
              <li key={item.id}>
                <Link href={`/news?article=${item.id}#article`}>{item.title}</Link>
                <p>{item.summary}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.follow}>
          {newsletterCover && (
            <Link href="/news#archive" className={styles.cover} aria-label="Newsletter archive">
              <Image src={newsletterCover} alt="RRRA newsletter cover" fill sizes="(max-width: 700px) 92vw, 32vw" />
            </Link>
          )}
          <h3>Follow RRRA</h3>
          <ul>
            <li>
              <Link href="/news#archive">
                <PhosphorIcon icon={newsletterIcon} /> Newsletter archive
              </Link>
            </li>
            <li>
              <a href={instagram}>
                <PhosphorIcon icon={instagramIcon} /> @rrra.cu on Instagram
              </a>
            </li>
          </ul>
          {socialSlots.length > 0 && (
            <div className={styles.socialPhotos}>
              {socialSlots.map((slot) => (
                <a key={slot} href={instagram} aria-label="View RRRA on Instagram">
                  <MediaFrame slot={slot} className={styles.socialMedia} alt="From RRRA on Instagram" />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className={`wrap ${styles.roles}`} id="get-involved" aria-labelledby="home-involvement">
        <div>
          <PhosphorIcon icon={volunteeringIcon} size={25} />
          <h2 id="home-involvement">Get involved</h2>
        </div>
        <ul className={styles.roleList}>
          {roles.map(({ name, href }) => (
            <li key={name}>
              <a href={href}>
                <span>{name}</span>
                <span>{href === volunteer ? "Apply" : "Ask about openings"}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
