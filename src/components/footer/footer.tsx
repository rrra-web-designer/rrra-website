"use client"

import { motion } from "framer-motion"
import { Mail } from "lucide-react"
import { FooterBrand } from "./brand"
import { FooterSection } from "./section"
import { FooterBar } from "./bar"
import { type SocialLinkProps } from "./social-link"
import { useState, useEffect } from "react"

interface FooterProps {
  className?: string
}

function hasReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const socialLinks: SocialLinkProps[] = [
  { 
    label: "Facebook", 
    icon: "facebook", 
    href: "https://facebook.com/rrra", 
    aria: "RRRA on Facebook" 
  },
  { 
    label: "X", 
    icon: "twitter", 
    href: "https://x.com/rrra", 
    aria: "RRRA on X" 
  },
  { 
    label: "Instagram", 
    icon: "instagram", 
    href: "https://instagram.com/rrra", 
    aria: "RRRA on Instagram" 
  }
]

export function Footer({ className }: FooterProps) {
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    setShouldAnimate(!hasReducedMotion())
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        duration: shouldAnimate ? 0.6 : 0,
        staggerChildren: shouldAnimate ? 0.1 : 0
      }
    }
  }

  return shouldAnimate ? (
    <motion.footer
      role="contentinfo"
      className={`
        bg-neutral-900 text-white
        dark:bg-neutral-900 dark:text-white
        high-contrast:bg-black high-contrast:text-white high-contrast:border-t high-contrast:border-white
        ${className || ''}
      `}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <motion.div 
          className="grid gap-10 md:grid-cols-12 items-start"
          variants={containerVariants}
        >
          {/* Brand Section */}
          <div className="md:col-span-4">
            <FooterBrand 
              logoText="RRRA"
              socialLinks={socialLinks}
            />
          </div>

          {/* Visit Us Section */}
          <FooterSection 
            title="VISIT US"
            className="md:col-span-3"
          >
            <address className="not-italic">
              232 Residence Commons,<br />
              1233 Colonel By Drive,<br />
              K1S5B7, BOX 1
            </address>
          </FooterSection>

          {/* Contact Us Section */}
          <FooterSection 
            title="CONTACT US"
            className="md:col-span-3"
          >
            <a
              href="mailto:info@rrra.ca"
              aria-label="Email RRRA at info@rrra.ca"
              className="inline-flex items-center gap-2 hover:text-white transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 rounded"
            >
              <Mail className="size-4 group-hover:scale-110 transition-transform" />
              info@rrra.ca
            </a>
          </FooterSection>

          {/* Office Hours Section */}
          <FooterSection 
            title="OFFICE HOURS"
            className="md:col-span-2"
          >
            <p>Monday – Friday<br />9am–5pm</p>
          </FooterSection>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <FooterBar 
        leftText="Designed and powered by Chil Consulting"
        leftHref="#"
        rightText="© Rideau River Residence Association."
      />
    </motion.footer>
  ) : (
    <footer
      role="contentinfo"
      className={`
        bg-neutral-900 text-white
        dark:bg-neutral-900 dark:text-white
        high-contrast:bg-black high-contrast:text-white high-contrast:border-t high-contrast:border-white
        ${className || ''}
      `}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 items-start">
          {/* Brand Section */}
          <div className="md:col-span-4">
            <FooterBrand 
              logoText="RRRA"
              socialLinks={socialLinks}
            />
          </div>

          {/* Visit Us Section */}
          <FooterSection 
            title="VISIT US"
            className="md:col-span-3"
          >
            <address className="not-italic">
              232 Residence Commons,<br />
              1233 Colonel By Drive,<br />
              K1S5B7, BOX 1
            </address>
          </FooterSection>

          {/* Contact Us Section */}
          <FooterSection 
            title="CONTACT US"
            className="md:col-span-3"
          >
            <a
              href="mailto:info@rrra.ca"
              aria-label="Email RRRA at info@rrra.ca"
              className="inline-flex items-center gap-2 hover:text-white transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 rounded"
            >
              <Mail className="size-4 group-hover:scale-110 transition-transform" />
              info@rrra.ca
            </a>
          </FooterSection>

          {/* Office Hours Section */}
          <FooterSection 
            title="OFFICE HOURS"
            className="md:col-span-2"
          >
            <p>Monday – Friday<br />9am–5pm</p>
          </FooterSection>
        </div>
      </div>

      {/* Bottom Bar */}
      <FooterBar 
        leftText="Designed and powered by Chil Consulting"
        leftHref="#"
        rightText="© Rideau River Residence Association."
      />
    </footer>
  )
}
