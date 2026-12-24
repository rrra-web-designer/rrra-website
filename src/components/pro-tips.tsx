"use client"

import { useReducedMotion } from "@/lib/use-reduced-motion"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Icon } from "@iconify/react/offline"
import funnelSimple from "@iconify-icons/ph/funnel-simple"
import bookmarkSimple from "@iconify-icons/ph/bookmark-simple"
import chatCircleDots from "@iconify-icons/ph/chat-circle-dots"

const proTipBlocks = [
  {
    id: "pt-1",
    headline: "Filter fast",
    copy: "Use categories to jump straight to what you need.",
    icon: funnelSimple,
  },
  {
    id: "pt-2", 
    headline: "Save for later",
    copy: "Bookmark pages to keep helpful links one tap away.",
    icon: bookmarkSimple,
  },
  {
    id: "pt-3",
    headline: "Ask the Concierge",
    copy: "Try the chatbot for quick answers and directions.",
    icon: chatCircleDots,
  }
]

export function ProTips() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const shouldAnimate = !useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Create transforms for each section
  const section1Opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6],
    shouldAnimate ? [0, 1, 1, 0] : [1, 1, 1, 1]
  )
  
  const section2Opacity = useTransform(
    scrollYProgress,
    [0.2, 0.4, 0.6, 0.8],
    shouldAnimate ? [0, 1, 1, 0] : [1, 1, 1, 1]
  )
  
  const section3Opacity = useTransform(
    scrollYProgress,
    [0.4, 0.6, 0.8, 1],
    shouldAnimate ? [0, 1, 1, 0] : [1, 1, 1, 1]
  )

  const visualParallax = useTransform(
    scrollYProgress,
    [0, 1],
    shouldAnimate ? ["0%", "12%"] : ["0%", "0%"]
  )

  const opacityTransforms = [section1Opacity, section2Opacity, section3Opacity]

  useEffect(() => {
    if (!shouldAnimate) return

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest < 0.3) setActiveIndex(0)
      else if (latest < 0.6) setActiveIndex(1)
      else setActiveIndex(2)
    })

    return () => unsubscribe()
  }, [scrollYProgress, shouldAnimate])

  return (
    <section 
      ref={containerRef}
      className="relative"
      style={{ minHeight: shouldAnimate ? "120vh" : "auto" }}
      aria-labelledby="pro-tips-title"
    >
      <div 
        className={`max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 ${
          shouldAnimate ? "sticky top-[12vh]" : ""
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 
                id="pro-tips-title"
                className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
              >
                Make the most of your resources
              </h2>
              <p className="text-lg text-muted-foreground">
                Pro tips to help you navigate and utilize our resources efficiently
              </p>
            </div>

            <div className="space-y-8">
              {proTipBlocks.map((block, index) => {
                const opacity = shouldAnimate ? opacityTransforms[index] : undefined
                
                return (
                  <motion.div
                    key={block.id}
                    style={{ opacity }}
                    className={`space-y-4 p-6 rounded-md transition-colors duration-500 ${
                      shouldAnimate && activeIndex === index
                        ? "bg-muted border-2 border-border"
                        : "border-2 border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-muted rounded-md shrink-0 flex items-center justify-center">
                        <Icon icon={block.icon} className="h-6 w-6 text-foreground" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <motion.h3 
                          className="text-xl font-semibold text-foreground"
                          animate={shouldAnimate ? { 
                            color: activeIndex === index ? "var(--primary)" : "var(--foreground)" 
                          } : {}}
                          transition={{ duration: 0.3 }}
                        >
                          {block.headline}
                        </motion.h3>
                        <p className="text-muted-foreground">
                          {block.copy}
                        </p>
                      </div>
                    </div>

                    {/* Progress indicator for reduced motion */}
                    {!shouldAnimate && (
                      <div className="text-xs text-muted-foreground">
                        Tip {index + 1} of {proTipBlocks.length}
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Counter for animated version */}
            {shouldAnimate && (
              <motion.div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Tip</span>
                <motion.span
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="tabular-nums text-lg font-semibold text-primary"
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                </motion.span>
                <span>of {String(proTipBlocks.length).padStart(2, "0")}</span>
              </motion.div>
            )}
          </div>

          {/* Visual Side */}
          <div className="relative h-96 lg:h-[500px] overflow-hidden rounded-md border bg-muted" aria-hidden="true">
            <motion.div
              style={{ y: visualParallax }}
              className="absolute inset-0"
            >
              {proTipBlocks.map((block, index) => {
                const isActive = shouldAnimate ? activeIndex === index : true
                
                return (
                  <motion.div
                    key={block.id}
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{
                      opacity: shouldAnimate ? (isActive ? 1 : 0) : index === 0 ? 1 : 0
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={shouldAnimate && isActive ? { 
                          scale: [1, 1.05, 1],
                          rotate: [0, 2, 0]
                        } : {}}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          repeatType: "reverse" 
                        }}
                        className="w-32 h-32 bg-background border border-border rounded-md flex items-center justify-center"
                      >
                        <Icon icon={block.icon} className="h-16 w-16 text-primary" aria-hidden="true" />
                      </motion.div>
                    </div>

                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
