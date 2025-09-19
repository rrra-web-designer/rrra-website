"use client"

import { motion } from "framer-motion"
import { Briefcase, Building2, Train, MapPin, Mail, Clock, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const essentialCards = [
  {
    id: "jobs",
    title: "RRRA Jobs Hiring",
    subtitle: "No current RRRA postings",
    body: "We're not hiring right now—check back soon.",
    primary: true,
    icon: Briefcase,
    span: "md:col-span-6",
    cta: { 
      label: "Get alerts", 
      href: "/resources/jobs#alerts",
      ariaLabel: "Get job alerts from RRRA"
    }
  },
  {
    id: "job-board",
    title: "On Campus Job Board",
    subtitle: "Find roles across campus",
    body: "Browse positions through the university job portal.",
    icon: Building2,
    span: "md:col-span-6"
    // Removed CTA button
  },
  {
    id: "via-rail",
    title: "Visit Home — Via Rail",
    subtitle: "Book your trip home",
    body: "Fast links to tickets and schedules.",
    icon: Train,
    span: "md:col-span-4"
    // Removed CTA button
  },
  {
    id: "visit-us",
    title: "Visit Us",
    subtitle: "232 Residence Commons, 1233 Colonel By Dr, K1S 5B7, BOX 1",
    body: "Note: offices may be closed—check for updates.",
    icon: MapPin,
    span: "md:col-span-4",
    cta: { 
      label: "Directions", 
      href: "/about#office",
      ariaLabel: "Get directions to RRRA office"
    }
  },
  {
    id: "contact",
    title: "Contact Us",
    subtitle: "Email to schedule an appointment",
    icon: Mail,
    span: "md:col-span-4",
    cta: { 
      label: "Email info@rrra.ca", 
      href: "mailto:info@rrra.ca",
      ariaLabel: "Email RRRA at info@rrra.ca"
    }
  },
  {
    id: "hours",
    title: "Office Hours",
    subtitle: "Mon–Fri · 9am–5pm",
    icon: Clock,
    span: "md:col-span-12"
    // Removed CTA button
  }
]

function hasReducedMotion() {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }
  return false
}

export function EssentialResources() {
  const shouldAnimate = !hasReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldAnimate ? 0.06 : 0,
        delayChildren: shouldAnimate ? 0.2 : 0
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: shouldAnimate ? 0.85 : 1, y: shouldAnimate ? 16 : 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldAnimate ? 0.45 : 0,
        ease: "easeOut"
      }
    }
  }

  return (
    <section 
      id="essential-resources"
      className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14"
      role="region"
      aria-label="Student essentials"
    >
      <div className="relative isolate rounded-3xl border bg-card text-card-foreground shadow-sm ring-1 ring-border overflow-hidden">
        <div className="px-6 md:px-10 py-10 md:py-14">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6 md:space-y-8"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="space-y-3">
              <div className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold tracking-wide">
                Student Essentials
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                What you need, right now
              </h2>
              
              <p className="text-muted-foreground">
                Quick links for jobs, getting home, and how to reach us—kept clean and fast.
              </p>
            </motion.div>

            {/* Cards Grid */}
            <motion.div 
              variants={containerVariants}
              className="grid gap-6 md:gap-8 md:grid-cols-12 items-stretch"
            >
              {essentialCards.map((card, index) => {
                const IconComponent = card.icon
                const isPrimary = card.primary
                
                return (
                  <motion.div
                    key={card.id}
                    variants={itemVariants}
                    whileHover={shouldAnimate ? { 
                      scale: 1.01, 
                      y: -2 
                    } : {}}
                    className={card.span}
                  >
                    <Card className={`
                      group relative overflow-hidden rounded-2xl border ring-1 transition-all duration-300 h-full
                      ${isPrimary 
                        ? 'bg-primary text-primary-foreground ring-transparent hover:shadow-lg' 
                        : 'bg-card text-card-foreground ring-border hover:shadow-md'
                      }
                      focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary
                    `}>
                      <CardContent className="p-5 md:p-6 flex flex-col h-full">
                        <div className="flex items-start gap-4 flex-1">
                          <div className={`
                            shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl
                            ${isPrimary 
                              ? 'bg-primary-foreground/10 text-primary-foreground' 
                              : 'bg-primary/10 text-primary'
                            }
                          `}>
                            <IconComponent className="h-5 w-5" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold tracking-tight">
                              {card.title}
                            </h3>
                            <p className={`text-sm mt-1 ${isPrimary ? 'opacity-80' : 'opacity-80'}`}>
                              {card.subtitle}
                            </p>
                            
                            {card.body && (
                              <p className={`text-sm mt-2 ${isPrimary ? 'opacity-75' : 'opacity-75'}`}>
                                {card.body}
                              </p>
                            )}
                          </div>
                        </div>
                        
                        {card.cta && (
                          <div className="mt-4">
                            <Button
                              asChild
                              variant={isPrimary ? "secondary" : "outline"}
                              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all min-h-[44px]"
                            >
                              <a 
                                href={card.cta.href}
                                aria-label={card.cta.ariaLabel}
                                className="flex items-center gap-2"
                              >
                                {card.cta.label}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
