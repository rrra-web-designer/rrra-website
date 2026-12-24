import Image from "next/image"

import { eventImage } from "@/data/assets"

import styles from "./events.module.css"

const highlights = [
  { photo: 1, title: "Welcome Week", alt: "A crowd watches a live concert under bright stage lights" },
  { photo: 7, title: "Game nights", alt: "Friends playing a board game together at a table" },
  { photo: 3, title: "House Games", alt: "Players competing in an indoor volleyball match" },
]

export function EventsGallery() {
  return (
    <section className={styles.gallery} aria-labelledby="past-events">
      <div className="wrap">
        <h2 id="past-events">Around residence</h2>
        <p>Sample photos of activities on the calendar.</p>
        <div className={styles.galleryGrid}>
          {highlights.map(({ photo, title, alt }) => (
            <figure key={photo}>
              <div className={styles.galleryPhoto}>
                <Image src={eventImage(photo)} alt={alt} fill sizes="(max-width: 520px) 90vw, 30vw" />
              </div>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
