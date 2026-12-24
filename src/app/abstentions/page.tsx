import type { Metadata } from "next"
import { PhosphorIcon } from "@/components/phosphor-icon"
import basket from "@iconify-icons/ph/basket"
import coffee from "@iconify-icons/ph/coffee"
import cookie from "@iconify-icons/ph/cookie"
import handHeart from "@iconify-icons/ph/hand-heart"

import { InfoAnchors, InfoImage, InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { Hours, OfficeStatus } from "@/components/office-status"
import { volunteer } from "@/data/rrra"

export const metadata: Metadata = { title: "Abstentions" }

const products = [
  { name: "Snacks", slot: "abstentions-snacks", icon: cookie },
  { name: "Drinks", slot: "abstentions-drinks", icon: coffee },
  { name: "Groceries", slot: "abstentions-groceries", icon: basket },
  { name: "Free period products", slot: "abstentions-period-products", icon: handHeart },
] as const

const team = [
  { title: "Store manager", slot: "abstentions-team-manager" },
  { title: "Assistant manager", slot: "abstentions-team-assistant" },
  { title: "Store clerks", slot: "abstentions-team-clerk" },
] as const

export default function AbstentionsPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <header className={styles.intro}>
        <div>
          <h1>Abstentions</h1>
          <p>Your residence store in Teraanga Commons.</p>
        </div>
      </header>

      <InfoAnchors
        links={[
          ["hours", "Store hours"],
          ["stock", "What’s in store"],
          ["team", "Store team"],
          ["notices", "Announcements"],
        ]}
      />

      <section className={`${styles.section} ${styles.split}`} id="hours">
        <div>
          <h2>Store hours</h2>
          <OfficeStatus store />
          <address className={styles.address}>
            Teraanga Commons<br />
            1125 Colonel By Drive<br />
            Ottawa, ON K1S 5B6
          </address>
          <InfoLink href="https://carleton.ca/campus-map/" external>Campus map</InfoLink>
          <InfoImage slot="abstentions-store" alt="Inside the Abstentions residence store" />
        </div>
        <div className={styles.storeHours}>
          <Hours store />
        </div>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="stock">
        <h2>What’s in store</h2>
        <ul className={styles.stockList}>
          {products.map(({ slot, name, icon }) => (
            <li key={slot}>
              <PhosphorIcon icon={icon} size={22} />
              <span>{name}</span>
              <InfoImage slot={slot} alt={name} size="thumb" />
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="team">
        <div>
          <h2>Store team</h2>
          <p>Ask about stock or working at the store.</p>
          <InfoLink href="mailto:info@rrra.ca?subject=Abstentions%20store">Email about Abstentions</InfoLink>
        </div>
        <ul className={styles.teamList}>
          {team.map(({ slot, title }) => (
            <li key={slot}>
              <span>{title}</span>
              <InfoImage slot={slot} alt={title} size="thumb" />
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="notices">
        <h2>Store announcements</h2>
        <div>
          <p>Exam hours and winter closure dates are awaiting confirmation.</p>
          <InfoLink href={volunteer} external>Find RRRA updates</InfoLink>
        </div>
      </section>
    </div>
  )
}
