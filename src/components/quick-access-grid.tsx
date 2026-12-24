import { ArrowUpRight, Bike, CalendarDays, HandHeart, ShoppingBasket, Trophy, UsersRound } from "lucide-react"
import Link from "next/link"
import { bikeShare } from "@/data/rrra"
import styles from "@/app/home.module.css"

const links = [
  { title: "Events", href: "/programming", icon: CalendarDays, color: "#FFD452" },
  { title: "Services", href: "/services", icon: HandHeart, color: "#B4E7CB" },
  { title: "Abstentions", href: "/abstentions", icon: ShoppingBasket, color: "#FFB7C9" },
  { title: "Bike Share", href: bikeShare, icon: Bike, color: "#B1D9FF" },
  { title: "House Games", href: "/houses", icon: Trophy, color: "#FFAA72" },
  { title: "Get Involved", href: "#get-involved", icon: UsersRound, color: "#D4C1FF" },
]

export function QuickAccessGrid() {
  return (
    <nav className={`wrap ${styles.shortcuts}`} aria-label="Quick access">
      {links.map(({ title, href, icon: Icon, color }) => (
        <Link key={title} href={href} style={{ backgroundColor: color }}>
          <Icon size={32} strokeWidth={2.1} aria-hidden />
          <span>{title}</span>
          <ArrowUpRight size={19} aria-hidden />
        </Link>
      ))}
    </nav>
  )
}
