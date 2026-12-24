"use client"

import Image from "next/image"
import Link from "next/link"
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { StillPennant } from "@/components/house-pennant"
import { houseResults, type House } from "@/data/houses"
import styles from "@/app/houses/houses.module.css"

export type HouseWithMascot = House & { mascotPath: string | null }

export function HouseDetails({ house }: { house: HouseWithMascot }) {
  const lastPodium = houseResults.find((result) => result.winners.includes(house.slug))

  return (
    <DialogContent className={styles.spotlight}>
      <div className={styles.spotlightArt}>
        {house.mascotPath ? (
          <Image
            src={house.mascotPath}
            alt={house.name + " mascot"}
            fill
            sizes="220px"
            unoptimized={house.mascotPath.endsWith(".svg")}
          />
        ) : (
          <StillPennant house={house} />
        )}
      </div>
      <div className={styles.spotlightBody}>
        <DialogTitle className={styles.spotlightTitle}>{house.name} House</DialogTitle>
        <DialogDescription className={styles.meta}>
          Sample rank {house.rank} · {house.points.toLocaleString("en-CA")} points
        </DialogDescription>
        {lastPodium && (
          <p className={styles.resultNote}>
            Last sample result · {lastPodium.name}, place {lastPodium.winners.indexOf(house.slug) + 1}
          </p>
        )}
        <div className={styles.spotlightLinks}>
          <Link href={"/governance#councillor-" + house.slug} className={styles.textLink}>
            Find your councillor
          </Link>
          <Link href="/programming?category=House%20Games#calendar" className={styles.textLink}>
            House Games calendar
          </Link>
        </div>
      </div>
    </DialogContent>
  )
}
