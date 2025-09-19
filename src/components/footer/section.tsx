"use client"

import { motion } from "framer-motion"
import { ReactNode, useState, useEffect } from "react"

interface FooterSectionProps {
  title: string
  children: ReactNode
  className?: string
}

function hasReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function FooterSection({ title, children, className }: FooterSectionProps) {
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    setShouldAnimate(!hasReducedMotion())
  }, [])

  const itemVariants = {
    hidden: { opacity: 0, y: shouldAnimate ? 20 : 0 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: shouldAnimate ? 0.6 : 0 }
    }
  }

  return shouldAnimate ? (
    <motion.div
      className={className}
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="space-y-5">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            {title}
          </h3>
          <div className="mt-3 h-[3px] w-10 bg-primary rounded-full" />
        </div>
        <div className="text-white/85 leading-relaxed">
          {children}
        </div>
      </div>
    </motion.div>
  ) : (
    <div className={className}>
      <div className="space-y-5">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            {title}
          </h3>
          <div className="mt-3 h-[3px] w-10 bg-primary rounded-full" />
        </div>
        <div className="text-white/85 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  )
}
