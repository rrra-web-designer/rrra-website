import type { Metadata } from "next"
import { HeartHandshake, House, MapPin, MessageCircle, Sparkles, UsersRound } from "lucide-react"

import { InfoAnchors, InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { MediaFrame } from "@/components/media-frame"
import { officeHours } from "@/lib/hours"
import { OfficeStatus } from "@/components/office-status"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = { title: "About RRRA" }

const principles = [
  {
    title: "Belonging",
    icon: House,
    color: "rose",
    text: "Everyone who lives in residence deserves to feel at home here.",
  },
  {
    title: "Care",
    icon: HeartHandshake,
    color: "gold",
    text: "Residents should be able to find practical help close to home.",
  },
  {
    title: "Voice",
    icon: MessageCircle,
    color: "blue",
    text: "Residents should have a say in the decisions that affect them.",
  },
  {
    title: "Play",
    icon: Sparkles,
    color: "green",
    text: "Shared experiences make it easier to meet the people around you.",
  },
] as const

const milestones = [
  {
    year: "1968",
    title: "Run by residents, for residents",
    text: "The residence association began in 1968.",
  },
  {
    year: "1976",
    title: "The association incorporates",
    text: "The residence association became an incorporated organization in 1976.",
  },
  {
    year: "1977",
    title: "Rideau River Residence Association",
    text: "The association took the Rideau River Residence Association name in 1977.",
  },
]

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <p className={styles.label}>Rideau River Residence Association</p>
            <h1>About RRRA</h1>
            <p>Run by residents, for residents at Carleton University since 1968.</p>
            <div className={styles.heroActions}>
              <InfoLink href="#office">Find the RRRA office</InfoLink>
            </div>
          </div>
          <div className={`${styles.visual} ${styles.rose}`}>
            <MediaFrame slot="about-leadership" className={styles.frame} alt="The RRRA leadership team" />
            <UsersRound className={styles.visualIcon} aria-hidden="true" strokeWidth={1.2} />
            <span>RRRA leadership</span>
          </div>
        </div>
      </header>
      <div className="wrap">
        <InfoAnchors
          links={[
            ["what-we-do", "What we do"],
            ["leadership", "Leadership"],
            ["principles", "Principles"],
            ["history", "History"],
            ["office", "Find us"],
          ]}
        />
        <section className={`${styles.section} ${styles.split}`} id="what-we-do">
          <div>
            <h2>What we do</h2>
            <p>
              RRRA is the student association for residents at Carleton. We represent residents, run events
              and offer services that make campus feel more like home.
            </p>
          </div>
          <div className={styles.featureLinks}>
            <InfoLink href="/programming">Find residence events</InfoLink>
            <InfoLink href="/services">Explore resident services</InfoLink>
            <InfoLink href="/governance">Bring an idea to Council</InfoLink>
          </div>
        </section>
        <section className={`${styles.band} ${styles.ink}`} id="leadership">
          <div>
            <h2>Resident leadership</h2>
            <p>
              RRRA’s student leaders work with house councillors to represent residents and organize programs
              across the community.
            </p>
          </div>
          <InfoLink href="/governance#councillors">Find your house councillor</InfoLink>
        </section>
      </div>
      <section className={`${styles.section} ${styles.tint}`} id="principles">
        <div className="wrap">
          <h2>Our principles</h2>
          <div className={styles.four}>
            {principles.map(({ title, icon: Icon, color, text }) => (
              <article key={title} className={`${styles.panel} ${styles.principle} ${styles[color]}`}>
                <Icon className={styles.principleIcon} aria-hidden="true" strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap">
        <section className={`${styles.section} ${styles.split}`} id="history">
          <div>
            <h2>RRRA history</h2>
            <p>Explore the association’s early years.</p>
          </div>
          <Tabs className={styles.tabs} defaultValue="1968">
            <TabsList className={styles.tabList} aria-label="Explore RRRA history">
              {milestones.map(({ year }) => (
                <TabsTrigger key={year} className={styles.tab} value={year}>
                  {year}
                </TabsTrigger>
              ))}
            </TabsList>
            {milestones.map(({ year, title, text }) => (
              <TabsContent className={styles.tabContent} key={year} value={year}>
                <span className={styles.historyYear} aria-hidden="true">
                  {year}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </TabsContent>
            ))}
          </Tabs>
        </section>
        <section className={`${styles.section} ${styles.split}`} id="office">
          <div className={`${styles.visual} ${styles.campus} ${styles.gold}`}>
            <MediaFrame
              slot="about-campus"
              className={styles.frame}
              alt="Teraanga Commons at Carleton University"
            />
            <MapPin className={styles.visualIcon} aria-hidden="true" strokeWidth={1.2} />
            <span>Teraanga Commons</span>
          </div>
          <div className={`${styles.panel} ${styles.blue}`}>
            <h2>Find us</h2>
            <OfficeStatus />
            <p>{officeHours}</p>
            <address>
              Teraanga Commons
              <br />
              1125 Colonel By Drive
              <br />
              Ottawa, ON K1S 5B6
            </address>
            <p>
              Residence reception is in room 234. Call{" "}
              <a className={styles.textLink} href="tel:+16135205609">
                613-520-5609
              </a>{" "}
              for desk assistance.
            </p>
            <div className={styles.heroActions}>
              <InfoLink href="https://carleton.ca/campus-map/">Campus map</InfoLink>
              <a className={styles.textLink} href="mailto:info@rrra.ca">
                info@rrra.ca
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
