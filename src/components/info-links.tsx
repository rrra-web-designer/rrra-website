import Image from "next/image"
import { PhosphorIcon } from "@/components/phosphor-icon"
import arrowUpRight from "@iconify-icons/ph/arrow-up-right"
import type { ReactNode } from "react"

import { media } from "@/lib/media"
import styles from "./info.module.css"

export function InfoLink({
  href,
  children,
  external = false,
  primary = false,
}: {
  href: string
  children: ReactNode
  external?: boolean
  primary?: boolean
}) {
  return (
    <a className={primary ? styles.action : styles.textLink} href={href}>
      {children}
      {external && <PhosphorIcon icon={arrowUpRight} size={16} />}
    </a>
  )
}

export function InfoAnchors({ links }: { links: [string, string][] }) {
  return (
    <nav aria-label="On this page" className={styles.anchors}>
      <ul>
        {links.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function InfoImage({
  slot,
  alt,
  size = "large",
}: {
  slot: string
  alt: string
  size?: "large" | "thumb" | "cover"
}) {
  const src = media(slot)
  if (!src) return null

  return (
    <div className={`${styles.image} ${styles[size]}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={size === "large" ? "(max-width: 700px) 90vw, 40vw" : "128px"}
      />
    </div>
  )
}
