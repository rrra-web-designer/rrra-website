import { ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"

import styles from "./info.module.css"

export function InfoLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className={styles.action} href={href}>
      {children} <ArrowUpRight aria-hidden="true" size={17} />
    </a>
  )
}

export function InfoAnchors({ links }: { links: [string, string][] }) {
  return (
    <nav aria-label="On this page" className={styles.anchors}>
      {links.map(([id, label]) => (
        <a key={id} href={`#${id}`}>
          {label}
        </a>
      ))}
    </nav>
  )
}
