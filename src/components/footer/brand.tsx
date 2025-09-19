"use client"

import { motion } from "framer-motion"
import { SocialLink, type SocialLinkProps } from "./social-link"
import { useState, useEffect } from "react"

interface FooterBrandProps {
  logoText: string
  socialLinks: SocialLinkProps[]
}

function hasReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function FooterBrand({ logoText, socialLinks }: FooterBrandProps) {
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    setShouldAnimate(!hasReducedMotion())
  }, [])

  const containerVariants = {
    hidden: { opacity: 0, y: shouldAnimate ? 20 : 0 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: shouldAnimate ? 0.6 : 0,
        staggerChildren: shouldAnimate ? 0.1 : 0
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: shouldAnimate ? 10 : 0 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: shouldAnimate ? 0.4 : 0 }
    }
  }

  return shouldAnimate ? (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <motion.div variants={itemVariants}>
        <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white">
          {logoText}
        </h2>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="flex items-center gap-4"
      >
        {socialLinks.map((social) => (
          <SocialLink key={social.label} {...social} />
        ))}
      </motion.div>
    </motion.div>
  ) : (
    <div className="space-y-6">
      <div>
        <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white">
          {logoText}
        </h2>
      </div>
      <div className="flex items-center gap-4">
        {socialLinks.map((social) => (
          <SocialLink key={social.label} {...social} />
        ))}
      </div>
    </div>
  )
}
