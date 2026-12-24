import type { Metadata } from "next"
import { Apple, CupSoda, Heart, ShoppingBasket, Store } from "lucide-react"

import { InfoAnchors, InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { MediaFrame } from "@/components/media-frame"
import { Hours, OfficeStatus } from "@/components/office-status"

export const metadata: Metadata = { title: "Abstentions" }

const products = [
  {
    name: "Snacks",
    slot: "abstentions-snacks",
    icon: Apple,
    color: "rose",
    copy: "Something sweet or salty between classes.",
  },
  {
    name: "Drinks",
    slot: "abstentions-drinks",
    icon: CupSoda,
    color: "blue",
    copy: "Grab a drink for the way to class or back to your room.",
  },
  {
    name: "Groceries",
    slot: "abstentions-groceries",
    icon: ShoppingBasket,
    color: "gold",
    copy: "Pick up a few everyday staples close to home.",
  },
  {
    name: "Free period products",
    slot: "abstentions-period-products",
    icon: Heart,
    color: "green",
    copy: "Ask the store team about available products.",
  },
] as const

const team = [
  { title: "Store Manager", slot: "abstentions-team-manager" },
  { title: "Assistant Manager", slot: "abstentions-team-assistant" },
  { title: "Store Clerks", slot: "abstentions-team-clerk" },
] as const

export default function AbstentionsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <p className={styles.label}>The residence store</p>
            <h1>Abstentions</h1>
            <p>Snacks, drinks and everyday essentials, right in Teraanga Commons.</p>
            <div className={styles.heroActions}>
              <OfficeStatus store />
              <InfoLink href="#hours">See store hours</InfoLink>
            </div>
          </div>
          <div className={`${styles.visual} ${styles.gold}`}>
            <MediaFrame
              slot="abstentions-store"
              className={styles.frame}
              alt="Inside the Abstentions residence store"
            />
            <Store className={styles.visualIcon} aria-hidden="true" strokeWidth={1.2} />
            <span>In Teraanga Commons</span>
          </div>
        </div>
      </header>
      <div className="wrap">
        <InfoAnchors
          links={[
            ["hours", "Store hours"],
            ["stock", "What you can get"],
            ["team", "Store team"],
            ["notices", "Announcements"],
          ]}
        />
        <section className={`${styles.section} ${styles.split}`} id="hours">
          <div>
            <h2>Store hours</h2>
            <p>
              Teraanga Commons
              <br />
              1125 Colonel By Drive
              <br />
              Ottawa, ON K1S 5B6
            </p>
            <InfoLink href="https://carleton.ca/campus-map/">Campus map</InfoLink>
          </div>
          <div className={styles.stack}>
            <div className={`${styles.panel} ${styles.gold}`}>
              <h3>Regular hours</h3>
              <Hours store />
            </div>
            <div className={styles.panel}>
              <h3>Exam period hours and winter closure</h3>
              <p>Seasonal hours and closure dates are awaiting confirmation.</p>
              <InfoLink href="https://linktr.ee/rrra.cu">Check RRRA updates</InfoLink>
            </div>
          </div>
        </section>
      </div>
      <section className={`${styles.section} ${styles.tint}`} id="stock">
        <div className="wrap">
          <h2>What you can get</h2>
          <div className={styles.four}>
            {products.map(({ slot, name, icon: Icon, color, copy }) => (
              <article className={styles.card} key={slot}>
                <div className={`${styles.visual} ${styles[color]}`}>
                  <MediaFrame slot={slot} className={styles.frame} alt={name} />
                  <Icon className={styles.visualIcon} aria-hidden="true" strokeWidth={1.2} />
                </div>
                <div className={styles.cardText}>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap">
        <section className={`${styles.section} ${styles.split}`} id="team">
          <div>
            <h2>Store team</h2>
            <p>For questions about stock or working at the store, reach out to RRRA.</p>
            <InfoLink href="mailto:info@rrra.ca?subject=Abstentions%20store">
              Email about Abstentions
            </InfoLink>
          </div>
          <div className={styles.team}>
            {team.map(({ slot, title }) => (
              <article key={slot}>
                <div className={`${styles.visual} ${styles.rose} ${styles.square}`}>
                  <MediaFrame slot={slot} className={styles.frame} alt={title} />
                </div>
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>
        <section className={`${styles.band} ${styles.ink}`} id="notices">
          <div>
            <h2>Store announcements</h2>
            <p>Check RRRA’s channels for store notices and schedule changes.</p>
          </div>
          <InfoLink href="https://linktr.ee/rrra.cu">Find RRRA updates</InfoLink>
        </section>
      </div>
    </div>
  )
}
