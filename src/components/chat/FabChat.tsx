"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChatWindow } from "./ChatWindow"
import { useAppContext } from "@/context/app-context"

function hasReducedMotion() {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }
  return false
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkIsMobile()
    window.addEventListener('resize', checkIsMobile)
    return () => window.removeEventListener('resize', checkIsMobile)
  }, [])

  return isMobile
}

export function FabChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const { shouldShowIntro } = useAppContext()
  const isMobile = useIsMobile()
  const shouldAnimate = !hasReducedMotion()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  // Don't render until mounted to prevent hydration issues, or if intro is showing
  if (!isMounted || shouldShowIntro) return null

  const fabVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 25,
        delay: 0.5 // Delay appearance slightly
      }
    },
    tap: { scale: 0.95 },
    hover: { scale: 1.05 }
  }

  const iconVariants = {
    chat: { rotate: 0, scale: 1 },
    close: { rotate: 180, scale: 1 }
  }

  return (
    <>
      <motion.div
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[60]"
        variants={shouldAnimate ? fabVariants : {}}
        initial={shouldAnimate ? "initial" : "animate"}
        animate="animate"
        whileTap={shouldAnimate ? "tap" : {}}
        whileHover={shouldAnimate ? "hover" : {}}
      >
        <Button
          onClick={handleToggle}
          size="icon"
          className={`
            h-12 w-12 md:h-14 md:w-14 rounded-full shadow-lg
            bg-primary hover:bg-primary/90 text-primary-foreground
            transition-all duration-200 ease-out
            focus:outline-2 focus:outline-offset-2 focus:outline-primary
            high-contrast:ring-2 high-contrast:ring-foreground
          `}
          aria-label={isOpen ? "Close RRRA chat assistant" : "Open RRRA chat assistant"}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isOpen ? 'close' : 'chat'}
              variants={shouldAnimate ? iconVariants : {}}
              initial={shouldAnimate ? { rotate: -180, scale: 0.8 } : iconVariants.chat}
              animate={isOpen ? iconVariants.close : iconVariants.chat}
              exit={shouldAnimate ? { rotate: 180, scale: 0.8 } : {}}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {isOpen ? (
                <X className="h-5 w-5 md:h-6 md:w-6" />
              ) : (
                <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
              )}
            </motion.div>
          </AnimatePresence>
        </Button>

        {/* Pulse animation when closed */}
        {!isOpen && shouldAnimate && (
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/20"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </motion.div>

      {/* Chat Window */}
      <ChatWindow 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        isMobile={isMobile}
      />
    </>
  )
}
