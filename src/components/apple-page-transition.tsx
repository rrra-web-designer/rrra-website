"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface ApplePageTransitionProps {
  children: ReactNode
  className?: string
}

// Apple-inspired animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.2,
      ease: [0.25, 0.46, 0.45, 0.94],
      staggerChildren: 0.08,
      delayChildren: 0.1,
    }
  }
}

const sectionVariants = {
  hidden: { 
    opacity: 0, 
    y: 25, 
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  }
}

export function ApplePageTransition({ children, className }: ApplePageTransitionProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {/* Automatically wrap sections in animation variants */}
      <motion.div variants={sectionVariants}>
        {children}
      </motion.div>
    </motion.div>
  )
}

// Export individual animation components for manual control
export function AnimatedSection({ children, className, delay = 0 }: { 
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCard({ children, className, delay = 0 }: { 
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
