import type { Metadata } from "next"
import { PhosphorIcon } from "@/components/phosphor-icon"
import envelopeSimple from "@iconify-icons/ph/envelope-simple"
import mapPin from "@iconify-icons/ph/map-pin"
import phone from "@iconify-icons/ph/phone"

import { InfoAnchors, InfoImage, InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { officeHours } from "@/lib/hours"
import { OfficeStatus } from "@/components/office-status"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = { title: "About RRRA" }

const principles = [
  ["Belonging", "Make residence welcoming to everyone who lives here."],
  ["Care", "Make practical help easy to find."],
  ["Voice", "Give residents a say in decisions about residence."],
  ["Play", "Bring neighbours together through shared activities."],
] as const

const milestones = [
  {
    year: "1968",
    title: "The association begins",
    text: "Carleton’s residence association was founded in 1968.",
  },
  {
    year: "1976",
    title: "The association incorporates",
    text: "The residence association incorporated in 1976.",
  },
  {
    year: "1977",
    title: "Rideau River Residence Association",
    text: "The association adopted its current name in 1977.",
  },
]

export default function AboutPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <header className={styles.intro}>
        <div>
          <h1>About RRRA</h1>
          <p>Carleton’s Rideau River Residence Association has been run by residents since 1968.</p>
        </div>
      </header>

      <InfoAnchors
        links={[
          ["office", "Find us"],
          ["what-we-do", "What we do"],
          ["leadership", "Leadership"],
          ["principles", "Principles"],
          ["history", "History"],
        ]}
      />

      <section className={`${styles.section} ${styles.split}`} id="office">
        <div>
          <h2>Find us</h2>
          <OfficeStatus />
          <p>{officeHours}</p>
          <InfoImage slot="about-campus" alt="Teraanga Commons at Carleton University" />
        </div>
        <dl className={styles.contacts}>
          <div>
            <dt><PhosphorIcon icon={mapPin} size={19} /> Visit the RRRA office</dt>
            <dd>
              <address>
                Teraanga Commons<br />
                1125 Colonel By Drive<br />
                Ottawa, ON K1S 5B6
              </address>
              <InfoLink href="https://carleton.ca/campus-map/" external>Campus map</InfoLink>
            </dd>
          </div>
          <div>
            <dt><PhosphorIcon icon={envelopeSimple} size={19} /> Email RRRA</dt>
            <dd><InfoLink href="mailto:info@rrra.ca">info@rrra.ca</InfoLink></dd>
          </div>
          <div>
            <dt><PhosphorIcon icon={phone} size={19} /> Residence reception</dt>
            <dd>Room 234, Teraanga Commons · <InfoLink href="tel:+16135205609">613-520-5609</InfoLink></dd>
          </div>
        </dl>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="what-we-do">
        <div>
          <h2>What we do</h2>
          <p>We represent students who live in residence, run events and provide services on campus.</p>
        </div>
        <ul className={styles.linkList}>
          <li><InfoLink href="/programming">Find residence events</InfoLink></li>
          <li><InfoLink href="/services">Explore resident services</InfoLink></li>
          <li><InfoLink href="/governance">Bring an idea to Council</InfoLink></li>
        </ul>
      </section>

      <section className={`${styles.section} ${styles.photoSection}`} id="leadership">
        <div>
          <h2>Resident leadership</h2>
          <p>RRRA’s student leaders and house councillors speak for residents and organize programmes.</p>
          <InfoLink href="/governance#councillors">Find your house councillor</InfoLink>
        </div>
        <InfoImage slot="about-leadership" alt="The RRRA leadership team" />
      </section>

      <section className={`${styles.section} ${styles.split}`} id="principles">
        <h2>Our principles</h2>
        <dl className={styles.definitionList}>
          {principles.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="history">
        <h2>RRRA history</h2>
        <Tabs className={styles.tabs} defaultValue="1968">
          <TabsList className={styles.tabList} aria-label="Explore RRRA history">
            {milestones.map(({ year }) => (
              <TabsTrigger key={year} className={styles.tab} value={year}>{year}</TabsTrigger>
            ))}
          </TabsList>
          {milestones.map(({ year, title, text }) => (
            <TabsContent className={styles.tabContent} key={year} value={year}>
              <h3>{title}</h3>
              <p>{text}</p>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  )
}
