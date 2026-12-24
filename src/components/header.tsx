"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import caretDown from "@iconify-icons/ph/caret-down"
import menuIcon from "@iconify-icons/ph/list"
import searchIcon from "@iconify-icons/ph/magnifying-glass"
import closeIcon from "@iconify-icons/ph/x"

import { PhosphorIcon } from "@/components/phosphor-icon"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Input } from "./ui/input"
import { routes } from "@/data/rrra"
import { houses } from "@/data/houses"
import { news } from "@/data/news"
import { events } from "@/data/events"

const noticeKey = "rrra-volunteers-2026-27"

function Announcements() {
  const [hidden, setHidden] = useState(false)
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    try {
      setHidden(sessionStorage.getItem(noticeKey) === "hidden")
    } catch {
      /* Session storage is optional. */
    }
  }, [])
  if (hidden) return null
  return (
    <aside className="notice" aria-label="Announcements">
      <div className="wrap notice-line">
        <Link href="/#get-involved">
          Join the 2026/27 volunteer team
        </Link>
        <button
          aria-label="More announcements"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          <PhosphorIcon icon={caretDown} size={15} />
        </button>
        <button
          className="dismiss"
          aria-label="Dismiss announcements"
          onClick={() => {
            setHidden(true)
            try {
              sessionStorage.setItem(noticeKey, "hidden")
            } catch {
              /* Keep dismissal in memory. */
            }
          }}
        >
          <PhosphorIcon icon={closeIcon} size={17} />
        </button>
      </div>
      {expanded && (
        <Link className="extra-notice" href="/governance#elections">
          Council nominations and elections
        </Link>
      )}
    </aside>
  )
}

const destinations = [
  ...routes.map(([label, href]) => ({ label, href })),
  { label: "Contact and office hours", href: "/about#office" },
  { label: "Campus Safety and emergency contacts", href: "/services#emergency-contacts-title" },
  { label: "Get involved · Jobs and volunteering", href: "/#get-involved" },
  { label: "House Games · Standings", href: "/houses" },
  { label: "Resources and support", href: "/services#essential-resources" },
  { label: "Newsletter archive", href: "/news#archive" },
  { label: "Council elections", href: "/governance#elections" },
  ...houses.map((house) => ({
    label: (house.slug === "lennox" ? "Lennox and Addington" : house.name) + " House",
    href: "/houses?house=" + house.slug,
  })),
  ...events.map((event) => ({
    label: event.title + " · " + event.category,
    href: "/programming?event=" + event.id,
  })),
  ...news.map((article) => ({ label: article.title, href: "/news?article=" + article.id + "#article" })),
]

function SiteSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const search = query.trim().toLowerCase()
  const matches = search
    ? destinations.filter((item) => item.label.toLowerCase().includes(search))
    : destinations.slice(0, 7)
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value)
        setQuery("")
      }}
    >
      <DialogTrigger className="icon-action" aria-label="Search RRRA">
        <PhosphorIcon icon={searchIcon} size={22} />
      </DialogTrigger>
      <DialogContent aria-describedby={undefined} className="max-h-[85dvh] overflow-auto">
        <DialogTitle>Search RRRA</DialogTitle>
        <Input
          placeholder="Search events, houses and services"
          aria-label="Search the site"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") document.querySelector<HTMLAnchorElement>(".search-matches a")?.click()
          }}
        />
        <div className="search-matches">
          {matches.map(({ label, href }) => (
            <Link href={href} key={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          {!matches.length && <p role="status">No results. Try a house name or event category.</p>}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function Header() {
  const path = usePathname()
  const [menu, setMenu] = useState(false)
  const links = routes.map(([label, href]) => (
    <Link
      key={href}
      href={href}
      onClick={() => setMenu(false)}
      aria-current={path === href || (path === "/resources" && href === "/services") ? "page" : undefined}
    >
      {label}
    </Link>
  ))
  return (
    <>
      <Announcements />
      <header className="masthead">
        <div className="wrap mast-inner">
          <Link href="/" className="wordmark">
            <span className="rrra-mark">RRRA</span>
            <span>
              Rideau River
              <br />
              Residence Association
            </span>
            <span className="sr-only">home</span>
          </Link>
          <nav aria-label="Main">{links}</nav>
          <SiteSearch />
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger aria-label="Open menu" className="mobile-menu icon-action">
              <PhosphorIcon icon={menuIcon} size={24} />
            </SheetTrigger>
            <SheetContent aria-describedby={undefined} className="p-6 overflow-auto">
              <SheetTitle>RRRA</SheetTitle>
              <nav className="mobile-links" aria-label="Mobile">
                {links}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  )
}
