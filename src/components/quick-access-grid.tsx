import bicycle from "@iconify-icons/ph/bicycle"
import calendar from "@iconify-icons/ph/calendar-dots"
import pennant from "@iconify-icons/ph/flag-pennant"
import lifebuoy from "@iconify-icons/ph/lifebuoy"
import storefront from "@iconify-icons/ph/storefront"
import people from "@iconify-icons/ph/users-three"
import Link from "next/link"

import { PhosphorIcon } from "@/components/phosphor-icon"
import { bikeShare } from "@/data/rrra"
import styles from "@/app/home.module.css"

const links = [
  { title: "Events", href: "/programming", icon: calendar },
  { title: "Services", href: "/services", icon: lifebuoy },
  { title: "Abstentions", href: "/abstentions", icon: storefront },
  { title: "Bike Share", href: bikeShare, icon: bicycle },
  { title: "House Games", href: "/houses", icon: pennant },
  { title: "Get involved", href: "#get-involved", icon: people },
]

export function QuickAccessGrid() {
  return (
    <nav className={`wrap ${styles.shortcuts}`} aria-label="Quick access">
      <ul>
        {links.map(({ title, href, icon }) => (
          <li key={title}>
            <Link href={href}>
              <PhosphorIcon icon={icon} size={24} />
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
