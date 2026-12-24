"use client"

import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import type { CSSProperties, MouseEvent } from "react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { houseResults, type House } from "@/data/houses"
import styles from "@/app/houses/houses.module.css"

type HouseWithMascot = House & { mascotPath: string | null }

function MascotStage({ house }: { house: HouseWithMascot }) {
  return (
    <div
      className={styles.stage}
      style={{ "--house": house.color, "--house-ink": house.ink } as CSSProperties}
    >
      {house.mascotPath ? (
        <Image
          src={house.mascotPath}
          alt={house.name + " mascot"}
          fill
          sizes="(max-width: 560px) 45vw, (max-width: 900px) 30vw, 25vw"
          unoptimized={house.mascotPath.endsWith(".svg")}
        />
      ) : (
        <span className={styles.stageFrame} aria-hidden="true" />
      )}
    </div>
  )
}

export function HouseShowcase({ houses }: { houses: HouseWithMascot[] }) {
  const searchParams = useSearchParams()
  const selected = houses.find((house) => house.slug === searchParams.get("house"))
  const lastPodium = selected && houseResults.find((result) => result.winners.includes(selected.slug))

  function openHouse(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    event.preventDefault()
    const url = new URL(window.location.href)
    url.searchParams.set("house", slug)
    window.history.pushState({ openedHouse: slug }, "", url)
  }

  function closeHouse() {
    if (window.history.state?.openedHouse === selected?.slug) {
      window.history.back()
      return
    }

    const url = new URL(window.location.href)
    url.searchParams.delete("house")
    window.history.replaceState(null, "", url)
  }

  return (
    <Dialog
      open={Boolean(selected)}
      onOpenChange={(open) => {
        if (!open) closeHouse()
      }}
    >
      <ul className={styles.houseGrid}>
        {houses.map((house) => (
          <li key={house.slug}>
            <a
              id={"house-" + house.slug}
              href={"/houses?house=" + house.slug}
              aria-haspopup="dialog"
              onClick={(event) => openHouse(event, house.slug)}
              className={styles.houseCard}
            >
              <MascotStage house={house} />
              <div className={styles.houseCardBody}>
                <div className={styles.houseCardTitle}>
                  <h3>{house.name}</h3>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </div>
                <p>{house.points.toLocaleString("en-CA")} sample points</p>
                <p className={styles.houseCouncillor}>Councillor contact</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
      {selected && (
        <DialogContent
          className={styles.spotlight}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            document.getElementById("house-" + selected.slug)?.focus()
          }}
        >
          <MascotStage house={selected} />
          <div className={styles.spotlightBody}>
            <DialogTitle className={styles.spotlightTitle}>{selected.name} House</DialogTitle>
            <DialogDescription className={styles.spotlightDescription}>
              Represent {selected.name} at House Games and meet the neighbours who wear your colours.
            </DialogDescription>
            <dl className={styles.spotlightStats}>
              <div>
                <dt>Sample rank</dt>
                <dd>#{selected.rank}</dd>
              </div>
              <div>
                <dt>Sample points</dt>
                <dd>{selected.points.toLocaleString("en-CA")}</dd>
              </div>
            </dl>
            {lastPodium && (
              <p>
                Last podium · {lastPodium.name}, place {lastPodium.winners.indexOf(selected.slug) + 1}
              </p>
            )}
            <Link href={"/governance#councillor-" + selected.slug} className={styles.textLink}>
              Find your councillor <ArrowUpRight size={16} />
            </Link>
            <Link href="/programming?category=House%20Games#calendar" className={styles.textLink}>
              House Games calendar <ArrowUpRight size={16} />
            </Link>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
