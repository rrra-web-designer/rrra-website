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
        <h2 id="past-events">Past event highlights</h2>
        <p>Illustrative photos of the kinds of events that bring residents together.</p>
        <div className={styles.galleryGrid}>
          {highlights.map(({ photo, title, alt }) => (
            <figure key={photo}>
              <Image src={eventImage(photo)} alt={alt} fill sizes="(max-width: 600px) 95vw, 55vw" />
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
