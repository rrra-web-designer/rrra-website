import type { Metadata } from "next"
import { BookOpen, Megaphone, Newspaper, ShoppingBasket, Trophy } from "lucide-react"

import { InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { MediaFrame } from "@/components/media-frame"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { news } from "@/data/news"

export const metadata: Metadata = { title: "News" }

const illustrations = {
  "house-games": { icon: Trophy, color: "gold" },
  "resident-voice": { icon: Megaphone, color: "rose" },
  "store-essentials": { icon: ShoppingBasket, color: "blue" },
} as const

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ article?: string; q?: string | string[]; category?: string | string[] }>
}) {
  const { article, q, category } = await searchParams
  const selected = news.find((entry) => entry.id === article)
  const categories = [...new Set(news.map((entry) => entry.category))]
  const query = typeof q === "string" ? q.trim().slice(0, 100) : ""
  const selectedCategory = categories.find((item) => item === category) ?? ""
  const filteredNews = news.filter(
    (entry) =>
      (!selectedCategory || entry.category === selectedCategory) &&
      `${entry.title} ${entry.summary}`.toLowerCase().includes(query.toLowerCase()),
  )
  const filtering = Boolean(query || selectedCategory)

  return (
    <div className={styles.page}>
      <header className={`${styles.hero} ${styles.gold}`}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <p className={styles.label}>From across residence</p>
            <h1>
              Community
              <br />
              news
            </h1>
            <p>Residence stories, RRRA updates and the newsletter archive.</p>
            <div className={styles.heroActions}>
              <InfoLink href="#archive">Newsletter archive</InfoLink>
            </div>
          </div>
          <div className={`${styles.editorial} ${styles.ink}`} aria-hidden="true">
            <Newspaper size={82} strokeWidth={1.1} />
            <div>
              <span>RRRA</span>
              <span>NEWS</span>
            </div>
          </div>
        </div>
      </header>
      <div className="wrap">
        {selected && (
          <article id="article" className={`${styles.band} ${styles.rose}`}>
            <div>
              <p className={styles.label}>{selected.category}</p>
              <h2>{selected.title}</h2>
              <p>{selected.body}</p>
              <a className={styles.textLink} href="/news#updates">
                Back to all stories
              </a>
            </div>
            <InfoLink href={selected.href}>{selected.action}</InfoLink>
          </article>
        )}
        <section id="updates" className={styles.section}>
          <h2>Community updates</h2>
          <form
            action="/news#news-results"
            method="get"
            role="search"
            aria-label="Search community updates"
            className={styles.search}
          >
            <label>
              Search stories
              <input type="search" name="q" defaultValue={query} maxLength={100} />
            </label>
            <label>
              Category
              <select name="category" defaultValue={selectedCategory}>
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <button className={styles.action} type="submit">
              Filter stories
            </button>
          </form>
          <p id="news-results" tabIndex={-1} className={styles.results}>
            {filteredNews.length === 0
              ? "No stories match your filters."
              : `${filteredNews.length} ${filteredNews.length === 1 ? "story" : "stories"}`}
            {filtering && (
              <>
                {" "}
                <a className={styles.textLink} href="/news#updates">
                  Clear filters
                </a>
              </>
            )}
          </p>
          <div className={styles.newsGrid}>
            {filteredNews.map(({ id, title, category, summary }) => {
              const { icon: Icon, color } = illustrations[id]
              return (
                <article className={styles.card} key={id}>
                  <div className={`${styles.visual} ${styles[color]}`}>
                    <MediaFrame slot={`news-${id}`} className={styles.frame} alt={title} />
                    <Icon className={styles.visualIcon} aria-hidden="true" strokeWidth={1.2} />
                  </div>
                  <div className={styles.cardText}>
                    <p className={styles.label}>{category}</p>
                    <h3>{title}</h3>
                    <p>{summary}</p>
                    <a className={styles.textLink} href={`/news?article=${id}#article`}>
                      Read story<span className="sr-only"> — {title}</span>
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
      <section className={`${styles.section} ${styles.tint}`} id="archive">
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2>Newsletter archive</h2>
            <p>Browse by year or email RRRA about a past issue.</p>
          </div>
          <Tabs className={styles.tabs} defaultValue="2026">
            <TabsList className={styles.tabList} aria-label="Newsletter archive year">
              <TabsTrigger className={styles.tab} value="2026">
                2026
              </TabsTrigger>
              <TabsTrigger className={styles.tab} value="2025">
                2025
              </TabsTrigger>
            </TabsList>
            {(["2026", "2025"] as const).map((year) => (
              <TabsContent key={year} value={year} className={`${styles.tabContent} ${styles.archive}`}>
                <div
                  className={`${styles.visual} ${styles.cover} ${year === "2026" ? styles.rose : styles.gold}`}
                >
                  <MediaFrame
                    slot={`news-cover-${year}`}
                    className={styles.frame}
                    alt={`${year} RRRA newsletter cover`}
                  />
                  <BookOpen className={styles.visualIcon} aria-hidden="true" strokeWidth={1.2} />
                </div>
                <div>
                  <h3>{year} newsletters</h3>
                  <p>No issues are currently listed for {year}.</p>
                  <InfoLink href={`mailto:info@rrra.ca?subject=${year}%20RRRA%20newsletter`}>
                    Ask about this year
                  </InfoLink>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  )
}
