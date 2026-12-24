import type { Metadata } from "next"
import { CalendarDays, UsersRound } from "lucide-react"
import type { CSSProperties } from "react"

import { InfoAnchors, InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { MediaFrame } from "@/components/media-frame"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { governanceLinks } from "@/data/governance"
import { houses } from "@/data/houses"

export const metadata: Metadata = { title: "Governance" }

export default function GovernancePage() {
  return (
    <div className={styles.page}>
      <header className={`${styles.hero} ${styles.ink}`}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <p className={styles.label}>Residence Council</p>
            <h1>Governance</h1>
            <p>
              Meet your house representatives, follow Council decisions and have a say in life on residence.
            </p>
            <div className={styles.heroActions}>
              <InfoLink href="#next-meeting">Next Council meeting</InfoLink>
            </div>
          </div>
          <div className={styles.houseMosaic}>
            {houses.map(({ slug, color, ink, name }) => (
              <a href={"#councillor-" + slug} key={slug} style={{ backgroundColor: color, color: ink }}>
                {name}
              </a>
            ))}
          </div>
        </div>
      </header>
      <div className="wrap">
        <InfoAnchors links={governanceLinks} />
        <section className={`${styles.band} ${styles.gold}`} id="next-meeting">
          <div>
            <CalendarDays aria-hidden="true" size={30} />
            <h2>Next Council meeting</h2>
            <p>The next meeting date, location and registration details are awaiting confirmation.</p>
          </div>
          <InfoLink href="mailto:info@rrra.ca?subject=Next%20Council%20meeting%20registration">
            Ask about registration
          </InfoLink>
        </section>
        <section id="councillors" className={styles.section}>
          <h2>House councillors</h2>
          <p>Contact RRRA to connect with the representative for your house.</p>
          <div className={styles.councillors}>
            {houses.map(({ slug, name, color, ink }) => (
              <article
                id={"councillor-" + slug}
                className={styles.card}
                key={slug}
                style={{ "--house": color, "--house-ink": ink } as CSSProperties}
              >
                <div className={`${styles.visual} ${styles.housePortrait}`}>
                  <MediaFrame
                    slot={`governance-${slug}`}
                    className={styles.frame}
                    alt={`${name} house councillor`}
                  />
                  <UsersRound className={styles.visualIcon} aria-hidden="true" strokeWidth={1.2} />
                </div>
                <div className={styles.cardText}>
                  <h3>
                    <span className={styles.houseBadge}>{name}</span>
                  </h3>
                  <a
                    className={styles.textLink}
                    href={`mailto:info@rrra.ca?subject=${encodeURIComponent(name + " house councillor")}`}
                  >
                    Contact councillor<span className="sr-only"> for {name}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section id="minutes" className={`${styles.section} ${styles.tint}`}>
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2>Council minutes</h2>
            <p>Meeting records are organized by year.</p>
          </div>
          <Tabs className={styles.tabs} defaultValue="2026">
            <TabsList className={styles.tabList} aria-label="Council minutes year">
              <TabsTrigger className={styles.tab} value="2026">
                2026
              </TabsTrigger>
              <TabsTrigger className={styles.tab} value="2025">
                2025
              </TabsTrigger>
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
        </div>
      </section>
      <div className="wrap">
        <div className={`${styles.section} ${styles.split}`}>
          <section id="advocacy" className={`${styles.panel} ${styles.rose}`}>
            <h2>Advocacy</h2>
            <p>
              Bring an idea, question or concern about residence life to Council. Tell us your house and what
              you’d like Council to consider.
            </p>
            <InfoLink href="mailto:info@rrra.ca?subject=Residence%20advocacy">Contact Council</InfoLink>
          </section>
          <section id="scholarship" className={`${styles.panel} ${styles.blue}`}>
            <h2>Scholarship</h2>
            <p>
              Contact RRRA for current scholarship information, including eligibility and application dates.
            </p>
            <InfoLink href="mailto:info@rrra.ca?subject=RRRA%20scholarship">Ask about scholarships</InfoLink>
          </section>
        </div>
        <section className={`${styles.band} ${styles.ink}`} id="elections">
          <div>
            <p className={styles.label}>Elections</p>
            <h2>Councillor by-elections</h2>
            <p>Ask RRRA about vacancies, nomination requirements and voting dates for your house.</p>
          </div>
          <InfoLink href="mailto:info@rrra.ca?subject=Councillor%20by-election%20nomination">
            Ask about nominations
          </InfoLink>
        </section>
      </div>
    </div>
  )
}
