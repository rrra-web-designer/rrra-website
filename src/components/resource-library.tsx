"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import resources from "@/data/resources.json"

interface Resource {
  title: string
  summary: string
  href: string
  thumb: string
}

function hasReducedMotion() {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }
  return false
}

export function ResourceLibrary() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const shouldAnimate = !hasReducedMotion()

  const visibleCount = 2
  const maxIndex = Math.max(0, resources.length - visibleCount)

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    
    if (isPlaying && !isHovered && shouldAnimate) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + visibleCount))
      }, 3800)
    }
  }, [isPlaying, isHovered, maxIndex, shouldAnimate])

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    startAutoPlay()
    return () => stopAutoPlay()
  }, [startAutoPlay, stopAutoPlay])

  const handlePrevious = useCallback(() => {
    stopAutoPlay()
    setCurrentIndex(prev => prev <= 0 ? maxIndex : prev - visibleCount)
    setTimeout(startAutoPlay, 5000) // Resume after 5 seconds
  }, [maxIndex, startAutoPlay, stopAutoPlay])

  const handleNext = useCallback(() => {
    stopAutoPlay()
    setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + visibleCount)
    setTimeout(startAutoPlay, 5000) // Resume after 5 seconds
  }, [maxIndex, startAutoPlay, stopAutoPlay])

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      handlePrevious()
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      handleNext()
    }
  }, [handlePrevious, handleNext])

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  const visibleResources = resources.slice(currentIndex, currentIndex + visibleCount)
  const totalSlides = Math.ceil(resources.length / visibleCount)
  const currentSlide = Math.floor(currentIndex / visibleCount)

  return (
    <section 
      className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14"
      aria-labelledby="resource-library-title"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h2 
            id="resource-library-title"
            className="text-3xl md:text-4xl font-bold text-foreground"
          >
            Resource Library
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our collection of guides, handbooks, and support materials
          </p>
        </div>

        <div 
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label="Resource library carousel"
        >
          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevious}
              disabled={resources.length <= visibleCount}
              className="flex items-center gap-2 hover:bg-primary/10"
              aria-label="Previous resources"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {currentSlide + 1} of {totalSlides}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-xs"
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              >
                {isPlaying ? "Pause" : "Play"}
              </Button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              disabled={resources.length <= visibleCount}
              className="flex items-center gap-2 hover:bg-primary/10"
              aria-label="Next resources"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Carousel Content */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={shouldAnimate ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldAnimate ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
                transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {visibleResources.map((resource: Resource, index) => (
                  <motion.div
                    key={`${resource.title}-${currentIndex + index}`}
                    initial={shouldAnimate ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: shouldAnimate ? 0.4 : 0, 
                      delay: shouldAnimate ? index * 0.1 : 0 
                    }}
                    whileHover={shouldAnimate ? { scale: 1.02 } : {}}
                    role="article"
                    aria-label={`Resource: ${resource.title}`}
                  >
                    <Card className="group h-full border-2 hover:border-primary/30 transition-all duration-300 shadow-md hover:shadow-lg">
                      <CardContent className="p-0">
                        <div className="relative overflow-hidden rounded-t-lg">
                          <AspectRatio ratio={16/9}>
                            <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">
                              <div className="text-center p-6">
                                <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-2xl flex items-center justify-center">
                                  <ExternalLink className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
                                  {resource.title}
                                </h3>
                              </div>
                            </div>
                          </AspectRatio>
                        </div>
                        
                        <div className="p-6 space-y-4">
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                            {resource.summary}
                          </p>
                          
                          <Button
                            asChild
                            variant="outline"
                            className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                          >
                            <a 
                              href={resource.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${resource.title} - ${resource.summary}`}
                            >
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View Resource
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                onClick={() => {
                  stopAutoPlay()
                  setCurrentIndex(index * visibleCount)
                  setTimeout(startAutoPlay, 5000)
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? "bg-primary w-6" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
