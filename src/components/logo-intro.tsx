"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { SkipForward } from "lucide-react"

interface LogoIntroProps {
  onIntroComplete: () => void
}

export function LogoIntro({ onIntroComplete }: LogoIntroProps) {
  const [showSkip, setShowSkip] = useState(false)

  useEffect(() => {
    // Show skip button after 0.5s for accessibility
    const skipTimer = setTimeout(() => setShowSkip(true), 500)
    
    // Auto-complete intro after animation duration
    const completeTimer = setTimeout(() => onIntroComplete(), 1500)
    
    return () => {
      clearTimeout(skipTimer)
      clearTimeout(completeTimer)
    }
  }, [onIntroComplete])

  const handleSkipIntro = () => {
    onIntroComplete()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        role="banner"
        aria-label="RRRA Logo Introduction"
      >
        {/* Skip Button for Accessibility */}
        <AnimatePresence>
          {showSkip && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "tween", ease: "easeOut" }}
              className="absolute top-4 right-4"
            >
              <Button
                variant="outline"
                size="sm"
                onClick={handleSkipIntro}
                className="flex items-center gap-2"
                aria-label="Skip introduction animation"
              >
                <SkipForward className="h-4 w-4" />
                Skip Intro
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* RRRA Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: [0.8, 1.1, 1],
            opacity: [0, 1, 1]
          }}
          transition={{
            duration: 1.5,
            times: [0, 0.6, 1],
            ease: "easeOut",
            // 23 fps = ~43.48ms per frame
            // Setting type to "tween" for consistent frame rate
            type: "tween"
          }}
          className="text-center"
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold text-primary mb-4"
            initial={{ letterSpacing: "0.5em" }}
            animate={{ letterSpacing: "0.1em" }}
            transition={{ 
              duration: 1, 
              delay: 0.3,
              type: "tween",
              ease: "easeOut"
            }}
          >
            RRRA
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.8,
              type: "tween",
              ease: "easeOut"
            }}
            className="text-lg md:text-xl text-muted-foreground font-medium"
          >
            Rideau River Residence Association
          </motion.p>
        </motion.div>

        {/* Background Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            duration: 2, 
            ease: "easeOut",
            type: "tween"
          }}
          className="absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-50" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
