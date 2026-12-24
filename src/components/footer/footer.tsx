import Link from "next/link"
import instagramIcon from "@iconify-icons/ph/instagram-logo"
import { PhosphorIcon } from "../phosphor-icon"
import { OfficeStatus } from "../office-status"
import { ThemeToggle } from "../theme-toggle"
import { address, instagram, bikeShare } from "@/data/rrra"

const groups = [
  [
    "Residents",
    [
      ["Services", "/services"],
      ["Abstentions", "/abstentions"],
      ["Bike Share", bikeShare],
      ["Emergency contacts", "/services#emergency-contacts-title"],
    ],
  ],
  [
    "Community",
    [
      ["Programming", "/programming"],
      ["House Games", "/houses"],
      ["News", "/news"],
      ["Get involved", "/#get-involved"],
    ],
  ],
  [
    "RRRA",
    [
      ["About", "/about"],
      ["Governance", "/governance"],
      ["Newsletter archive", "/news#archive"],
      ["Find us", "/about#office"],
    ],
  ],
] as const

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="rrra-mark">
              RRRA
            </Link>
            <p>Rideau River Residence Association</p>
            <OfficeStatus />
            <address>{address}</address>
            <a href="mailto:info@rrra.ca">info@rrra.ca</a>
          </div>
          {groups.map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} RRRA</span>
          <a href={instagram}>
            <PhosphorIcon icon={instagramIcon} size={18} /> @rrra.cu
          </a>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  )
}
