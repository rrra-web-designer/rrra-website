"use client"

import { useSearchParams } from "next/navigation"
import { Icon } from "@iconify/react/offline"
import arrowLeft from "@iconify-icons/ph/arrow-left"
import arrowRight from "@iconify-icons/ph/arrow-right"
import caretDown from "@iconify-icons/ph/caret-down"
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { HouseDetails, type HouseWithMascot } from "@/components/house-showcase"
import { HousePennant } from "@/components/house-pennant"
import styles from "@/app/houses/houses.module.css"

type ScoreboardProps = {
  houses: HouseWithMascot[]
  children: ReactNode
}

export function LinkedHouseScoreboard(props: ScoreboardProps) {
  const search = useSearchParams()
  return <HouseScoreboard {...props} linkedSlug={search.get("house")} />
}

export function HouseScoreboard({
  houses,
  children,
  linkedSlug,
}: ScoreboardProps & { linkedSlug?: string | null }) {
  const linkedIndex = houses.findIndex((house) => house.slug === linkedSlug)
  const [selection, setSelection] = useState({ index: Math.max(linkedIndex, 0), direction: 1 })
  const [showDetails, setShowDetails] = useState(false)
  const index = linkedIndex < 0 ? selection.index : linkedIndex
  const selected = houses[index]
  const picker = useId()
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const drag = useRef<{ x: number; y: number; id: number } | null>(null)
  const byName = [...houses].sort((a, b) => a.name.localeCompare(b.name, "en-CA"))
  const place = selected.rank + (["st", "nd", "rd"][selected.rank - 1] ?? "th")

  useEffect(() => {
    const details = detailsRef.current
    function revealStandings() {
      if (details && window.location.hash === "#standings") details.open = true
    }
    revealStandings()
    window.addEventListener("hashchange", revealStandings)
    return () => window.removeEventListener("hashchange", revealStandings)
  }, [])

  function move(direction: number) {
    setSelection(({ index }) => ({
      index: (index + direction + houses.length) % houses.length,
      direction,
    }))
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLButtonElement) || !event.currentTarget.contains(event.target)) return
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    move(event.key === "ArrowRight" ? 1 : -1)
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary) return
    if (event.target instanceof Element && event.target.closest("button, select, label, a")) return
    if (event.target instanceof Element && !event.currentTarget.contains(event.target)) return
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    drag.current = null
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 38 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
      move(dx < 0 ? 1 : -1)
    }
  }

  function onDetailsChange(open: boolean) {
    if (linkedSlug === undefined) {
      setShowDetails(open)
      return
    }

    const url = new URL(window.location.href)
    if (open) {
      url.searchParams.set("house", selected.slug)
      window.history.pushState({ openedHouse: selected.slug }, "", url)
      return
    }

    setSelection({ index, direction: selection.direction })
    if (window.history.state?.openedHouse === selected.slug) {
      window.history.back()
    } else {
      url.searchParams.delete("house")
      window.history.replaceState(null, "", url)
    }
  }

  return (
    <>
      <div
        className={styles.scoreboard}
        role="group"
        aria-label="House standings"
        aria-roledescription="carousel"
        onKeyDown={onKeyDown}
        onPointerDown={startSwipe}
        onPointerUp={finishSwipe}
        onPointerCancel={() => { drag.current = null }}
        onLostPointerCapture={() => { drag.current = null }}
      >
        <div className={styles.pennantStage}>
          <HousePennant house={selected} direction={selection.direction} />
        </div>
        <div className={styles.scorePanel}>
          <div className={styles.readout} aria-live="polite" aria-atomic="true">
            <p className={styles.meta}>Sample standings</p>
            <p className={styles.houseName}>{selected.name}</p>
            <p className={styles.housePoints}>
              <strong>{selected.points.toLocaleString("en-CA")}</strong> points
            </p>
            <p className={styles.place}>{place} place</p>
          </div>
          <Dialog open={linkedSlug === undefined ? showDetails : linkedIndex >= 0} onOpenChange={onDetailsChange}>
            <DialogTrigger type="button" className={styles.textLink} aria-label={selected.name + " house details"}>
              House details
            </DialogTrigger>
            <HouseDetails house={selected} />
          </Dialog>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous house" className={styles.step} onClick={() => move(-1)}>
              <Icon icon={arrowLeft} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next house" className={styles.step} onClick={() => move(1)}>
              <Icon icon={arrowRight} aria-hidden="true" />
            </button>
            <span className={styles.picker}>
              <label htmlFor={picker}>Choose a house</label>
              <select
                id={picker}
                value={selected.slug}
                onChange={(event) => {
                  const next = houses.findIndex((house) => house.slug === event.currentTarget.value)
                  if (next >= 0) setSelection({ index: next, direction: Math.sign(next - index) || 1 })
                }}
              >
                {byName.map((house) => <option key={house.slug} value={house.slug}>{house.name}</option>)}
              </select>
              <Icon icon={caretDown} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
      <details id="standings" ref={detailsRef} className={styles.comparison}>
        <summary>Compare all houses <Icon icon={caretDown} aria-hidden="true" /></summary>
        <div className={styles.comparisonBody}>{children}</div>
      </details>
    </>
  )
}
