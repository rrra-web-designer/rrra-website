"use client"

import { useState, useEffect } from "react"
import { Facebook, Twitter, Instagram } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SocialLinkProps {
  label: string
  icon: "facebook" | "twitter" | "instagram"
  href: string
  aria: string
}

function hasReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const iconMap = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
}

export function SocialLink({ label, icon, href, aria }: SocialLinkProps) {
  const [shouldAnimate, setShouldAnimate] = useState(false)
  const IconComponent = iconMap[icon]

  useEffect(() => {
    setShouldAnimate(!hasReducedMotion())
  }, [])

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={aria}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full transition-all duration-200",
        "bg-white text-neutral-800 hover:bg-white/90",
        "dark:bg-white dark:text-neutral-800 dark:hover:bg-white/90",
        "high-contrast:bg-white high-contrast:text-black high-contrast:hover:bg-white/90",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "focus-visible:ring-primary dark:focus-visible:ring-primary high-contrast:focus-visible:ring-white high-contrast:focus-visible:ring-offset-black",
        shouldAnimate && "hover:scale-105 active:scale-95"
      )}
    >
      <IconComponent className="size-4" />
      <span className="sr-only">{label}</span>
    </a>
  )
}
