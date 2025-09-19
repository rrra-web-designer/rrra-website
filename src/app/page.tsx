"use client"

import { useEffect, useState } from "react"
import { LogoIntro } from "@/components/logo-intro"
import { Header } from "@/components/header"
import { PhotoSliderBackground } from "@/components/photo-slider-background"
import { CampusMap3D } from "@/components/CampusMap3D"
import { InteractiveCTACards } from "@/components/interactive-cta-cards"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, House, Users, Heart } from "lucide-react"
import { useAppContext } from "@/context/app-context"
import { AnimatedSection, AnimatedCard } from "@/components/apple-page-transition"

// Hero images for background
const heroImages = [
  "/IMG_4471-scaled-1920w.webp"
]

export default function Home() {
  const { shouldShowIntro, setShouldShowIntro } = useAppContext()
  const [isContentReady, setIsContentReady] = useState(false)

  useEffect(() => {
    if (!shouldShowIntro) {
      // Small delay to ensure smooth transition
      const timer = setTimeout(() => setIsContentReady(true), 100)
      return () => clearTimeout(timer)
    }
  }, [shouldShowIntro])

  function handleIntroComplete() {
    setShouldShowIntro(false)
  }

  if (shouldShowIntro) {
    return <LogoIntro onIntroComplete={handleIntroComplete} />
  }

  return (
    <div className={`bg-background home-loading ${isContentReady ? 'ready' : ''}`}>
      <Header />
      
      {/* Hero Section with Background */}
      <AnimatedSection delay={0}>
        <section className="relative container mx-auto px-4 py-16 md:py-24 overflow-hidden">
          {/* Background - show image slider */}
          <PhotoSliderBackground 
            images={heroImages}
            autoSlideInterval={6000}
            className="rounded-3xl"
          />
          
          {/* Hero Content with white text for visibility over photo */}
          <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
            <Badge variant="outline" className="mb-4 bg-white/10 text-white border-white/30 backdrop-blur-sm">
              Welcome to RRRA
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-2xl">
              Your Home
              <span className="block text-white drop-shadow-2xl">Away From</span>
              <span className="block drop-shadow-2xl">Home</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
              Building community, fostering connections, and enhancing your residence experience. 
              Welcome to the Rideau River Residence Association.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Button size="lg" className="text-lg px-8 py-6 bg-white/90 text-black hover:bg-white">
                Join Our Community
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-black backdrop-blur-sm bg-white/10">
                Explore Residences
              </Button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* 3D Interactive Residence Map */}
      <AnimatedSection delay={0.3}>
        <div className="container mx-auto px-4">
          <CampusMap3D />
        </div>
      </AnimatedSection>
      
      {/* Features Section */}
      <AnimatedSection delay={0.5}>
        <div className="container mx-auto px-4 mt-24">
          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedCard delay={0.6}>
              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <House className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Modern Living Spaces</h3>
                <p className="text-muted-foreground">
                  Comfortable, well-equipped residences designed for academic success and personal growth.
                </p>
              </div>
            </AnimatedCard>
            
            <AnimatedCard delay={0.7}>
              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Vibrant Community</h3>
                <p className="text-muted-foreground">
                  Connect with fellow students through events, activities, and shared experiences.
                </p>
              </div>
            </AnimatedCard>
            
            <AnimatedCard delay={0.8}>
              <div className="text-center space-y-4 p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Student Support</h3>
                <p className="text-muted-foreground">
                  Dedicated support services and advocacy to ensure your residence experience is positive.
                </p>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </AnimatedSection>
      
      {/* Interactive CTA Cards */}
      <AnimatedSection delay={0.9}>
        <InteractiveCTACards />
      </AnimatedSection>
    </div>
  )
}
