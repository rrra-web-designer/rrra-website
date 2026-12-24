import type { Metadata } from "next"
import { PhosphorIcon } from "@/components/phosphor-icon"
import calendarDots from "@iconify-icons/ph/calendar-dots"

import { InfoAnchors, InfoImage, InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { governanceLinks } from "@/data/governance"
import { houseDirectory } from "@/data/houses"

export const metadata: Metadata = { title: "Governance" }

const councillors = [...houseDirectory].sort((a, b) => a.name.localeCompare(b.name, "en-CA"))

export default function GovernancePage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <header className={styles.intro}>
        <div>
          <h1>Governance</h1>
          <p>Find your house representative, follow Council meetings and raise issues about residence life.</p>
        </div>
      </header>

      <InfoAnchors links={governanceLinks} />

      <section id="councillors" className={styles.section}>
        <h2>House councillors</h2>
        <p>Email RRRA to get in touch with your house representative.</p>
        <ul className={styles.directory}>
          {councillors.map(({ slug, name }) => (
            <li id={`councillor-${slug}`} key={slug}>
              <InfoImage slot={`governance-${slug}`} alt={`${name} house councillor`} size="thumb" />
              <h3>{name}</h3>
              <InfoLink href={`mailto:info@rrra.ca?subject=${encodeURIComponent(name + " house councillor")}`}>
                Contact councillor<span className="sr-only"> for {name}</span>
              </InfoLink>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="next-meeting">
        <h2 className={styles.withIcon}>
          <PhosphorIcon icon={calendarDots} size={26} />
          Next Council meeting
        </h2>
        <div>
          <p>The next meeting date and location are awaiting confirmation.</p>
          <InfoLink href="mailto:info@rrra.ca?subject=Next%20Council%20meeting%20registration">
            Ask about registration
          </InfoLink>
        </div>
      </section>

      <section id="minutes" className={`${styles.section} ${styles.split}`}>
        <h2>Council minutes</h2>
        <Tabs className={styles.tabs} defaultValue="2026">
          <TabsList className={styles.tabList} aria-label="Council minutes year">
            {["2026", "2025"].map((year) => (
              <TabsTrigger key={year} className={styles.tab} value={year}>{year}</TabsTrigger>
            ))}
          </TabsList>
          {["2026", "2025"].map((year) => (
            <TabsContent className={styles.tabContent} key={year} value={year}>
              <h3>{year} meeting records</h3>
              <p>Minutes for {year} are currently unavailable on this site.</p>
              <InfoLink href={`mailto:info@rrra.ca?subject=${year}%20RRRA%20Council%20minutes`}>
                Request {year} minutes
              </InfoLink>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="advocacy">
        <h2>Advocacy</h2>
        <div>
          <p>Have an idea or concern? Tell Council your house and what you’d like them to consider.</p>
          <InfoLink href="mailto:info@rrra.ca?subject=Residence%20advocacy">Contact Council</InfoLink>
        </div>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="scholarship">
        <h2>Scholarship</h2>
        <div>
          <p>Ask RRRA about eligibility and application dates.</p>
          <InfoLink href="mailto:info@rrra.ca?subject=RRRA%20scholarship">Ask about scholarships</InfoLink>
        </div>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="elections">
        <h2>Councillor by-elections</h2>
        <div>
          <p>Ask RRRA about vacancies, nominations and voting dates for your house.</p>
          <InfoLink href="mailto:info@rrra.ca?subject=Councillor%20by-election%20nomination">
            Ask about nominations
          </InfoLink>
        </div>
      </section>
    </div>
  )
}
