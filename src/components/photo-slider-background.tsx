"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

interface PhotoSliderBackgroundProps {
  images: string[]
  autoSlideInterval?: number
  className?: string
}

function hasReducedMotion() {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }
  return false
}

export function PhotoSliderBackground({ 
  images, 
  autoSlideInterval = 6000,
  className = ""
}: PhotoSliderBackgroundProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>(new Array(images.length).fill(false))
  const shouldAnimate = !hasReducedMotion()

  useEffect(() => {
    if (!shouldAnimate || images.length <= 1) return
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      ) 
    }, autoSlideInterval)

    return () => clearInterval(interval)
  }, [images.length, autoSlideInterval, shouldAnimate])

  const handleImageLoad = (index: number) => {
    setImagesLoaded(prev => {
      const newState = [...prev]
      newState[index] = true
      return newState
    })
  }

  // Don't render anything if no images provided
  if (!images.length) return null

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          initial={shouldAnimate ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldAnimate ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
          transition={{ duration: shouldAnimate ? 1.2 : 0, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentImageIndex]}
            alt={`Event photo ${currentImageIndex + 1}`}
            fill
            className="object-cover object-center"
            priority={currentImageIndex === 0}
            quality={85}
            onLoad={() => handleImageLoad(currentImageIndex)}
            onError={(e) => {
              console.error('Image failed to load:', images[currentImageIndex])
            }}
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/50 dark:bg-black/65" />
      
      {/* Gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      {/* Slide indicators (only show if multiple images) */}
      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-black/20 ${
                index === currentImageIndex 
                  ? 'bg-white/90 scale-110' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Loading indicator for current image */}
      {!imagesLoaded[currentImageIndex] && (
        <div className="absolute inset-0 bg-muted/20 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}
