"use client"

import { useEffect, useId, useRef, useState } from "react"
import { useReducedMotion } from "@/lib/use-reduced-motion"
import type { House } from "@/data/houses"
import type { PennantScene } from "@/components/pennant-scene"
import styles from "@/app/houses/houses.module.css"

export function StillPennant({ house }: { house: House }) {
  const id = useId()
  const cloth = "M46 31h148l-5 229-69-43-69 43z"

  return (
    <svg viewBox="0 0 240 288" className={styles.stillPennant} aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#000" stopOpacity=".08" />
          <stop offset=".2" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".4" stopColor="#000" stopOpacity=".12" />
          <stop offset=".53" stopColor="#fff" stopOpacity=".11" />
          <stop offset=".72" stopColor="#000" stopOpacity=".08" />
          <stop offset=".89" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".17" />
        </linearGradient>
      </defs>
      <rect x="27" y="26" width="186" height="8" rx="3" fill="#866448" />
      <circle cx="28" cy="30" r="5" fill="#a07d55" />
      <circle cx="212" cy="30" r="5" fill="#a07d55" />
      <path d={cloth} fill={house.color} />
      <path d="M53 36h134l-4.5 213-62.5-39-62.5 39z" fill="none" stroke={house.ink} strokeDasharray="1.6 2" strokeWidth="1.2" opacity=".75" />
      <path d="M55 53h130M58 161h124" fill="none" stroke={house.ink} strokeWidth="3" />
      <path d="M56 57h128M58 165h124" fill="none" stroke={house.ink} strokeWidth=".8" />
      <text x="120" y="142" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="bold" fontSize="94" fill={house.ink}>
        {house.name[0]}
      </text>
      <path d={cloth} fill={`url(#${id})`} />
    </svg>
  )
}

export function HousePennant({ house, direction }: { house: House; direction: number }) {
  const reduceMotion = useReducedMotion()
  const view = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scene = useRef<PennantScene | null>(null)
  const latestHouse = useRef(house)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    latestHouse.current = house
    scene.current?.changeHouse(house, direction)
  }, [house, direction])

  useEffect(() => {
    const host = view.current
    const canvas = canvasRef.current
    if (!host || !canvas || reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let disposed = false
    let observer: IntersectionObserver | undefined

    function showStillImage() {
      setReady(false)
      scene.current?.dispose()
      scene.current = null
    }

    async function start() {
      const options: WebGLContextAttributes = { alpha: true, antialias: true, powerPreference: "low-power" }
      try {
        // Check support before loading the Three.js chunk. Some GPUs expose only WebGL 1.
        const context = canvas?.getContext("webgl2", options)
        if (!context || !canvas || !host) return
        const { createPennantScene } = await import("@/components/pennant-scene")
        if (disposed || context.isContextLost()) return
        scene.current = createPennantScene(host, canvas, context, latestHouse.current, showStillImage)
        setReady(true)
      } catch {
        showStillImage()
      }
    }

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer?.disconnect()
        void start()
      }, { rootMargin: "140px" })
      observer.observe(host)
    } else {
      void start()
    }

    return () => {
      disposed = true
      observer?.disconnect()
      showStillImage()
    }
  }, [reduceMotion])

  return (
    <div ref={view} className={styles.pennantView} aria-hidden="true" data-renderer={ready && !reduceMotion ? "webgl" : "still"}>
      <StillPennant house={house} />
      <canvas key={reduceMotion ? "still" : "motion"} ref={canvasRef} className={styles.pennantCanvas} />
    </div>
  )
}
