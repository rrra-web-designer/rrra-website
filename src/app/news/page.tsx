import type { Metadata } from "next"

import { InfoAnchors, InfoImage, InfoLink } from "@/components/info-links"
import styles from "@/components/info.module.css"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { news } from "@/data/news"

export const metadata: Metadata = { title: "News" }

const dateFormat = new Intl.DateTimeFormat("en-CA", { dateStyle: "medium", timeZone: "UTC" })

function StoryMeta({ category, published }: { category: string; published?: string }) {
  const date = published ? new Date(published) : null
  const label = date && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : null

  return (
    <span className={styles.topic}>
      {category}
      {label && <> · <time dateTime={published}>{label}</time></>}
    </span>
  )
}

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
    <div className={`wrap ${styles.page}`}>
      <header className={styles.intro}>
        <div>
          <h1>Community news</h1>
        </div>
      </header>
      <InfoAnchors links={[["updates", "Community updates"], ["archive", "Newsletter archive"]]} />

      {selected && (
        <article id="article" className={`${styles.section} ${styles.photoSection}`}>
          <div>
            <StoryMeta category={selected.category} published={selected.published} />
            <h2>{selected.title}</h2>
            <p>{selected.body}</p>
            <div className={styles.actions}>
              <InfoLink href={selected.href} primary>{selected.action}</InfoLink>
              <InfoLink href="/news#updates">Back to all stories</InfoLink>
            </div>
          </div>
          <InfoImage slot={`news-${selected.id}`} alt={selected.title} />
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
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <button className={styles.action} type="submit">Filter stories</button>
        </form>
        <div id="news-results" className={styles.newsResults} tabIndex={-1}>
          {filtering && (
            <div className={styles.results}>
              <p>
                {filteredNews.length === 0
                  ? "No stories match your filters."
                  : `${filteredNews.length} ${filteredNews.length === 1 ? "story" : "stories"} found`}
              </p>
              <InfoLink href="/news#updates">Clear filters</InfoLink>
            </div>
          )}
          {filteredNews.length > 0 && (
            <ul className={styles.storyList}>
              {filteredNews.map(({ id, title, category, summary, published }) => (
                <li key={id}>
                  <StoryMeta category={category} published={published} />
                  <div>
                    <h3><a href={`/news?article=${id}#article`}>{title}</a></h3>
                    <p>{summary}</p>
                  </div>
                  <InfoImage slot={`news-${id}`} alt="" size="thumb" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className={`${styles.section} ${styles.split}`} id="archive">
        <h2>Newsletter archive</h2>
        <Tabs className={styles.tabs} defaultValue="2026">
          <TabsList className={styles.tabList} aria-label="Newsletter archive year">
            {["2026", "2025"].map((year) => (
              <TabsTrigger key={year} className={styles.tab} value={year}>{year}</TabsTrigger>
            ))}
          </TabsList>
          {["2026", "2025"].map((year) => (
            <TabsContent key={year} value={year} className={`${styles.tabContent} ${styles.archive}`}>
              <div>
                <h3>{year} newsletters</h3>
                <p>No issues are currently listed for {year}.</p>
                <InfoLink href={`mailto:info@rrra.ca?subject=${year}%20RRRA%20newsletter`}>
                  Ask about this year
                </InfoLink>
              </div>
              <InfoImage slot={`news-cover-${year}`} alt={`${year} RRRA newsletter cover`} size="cover" />
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  )
}
